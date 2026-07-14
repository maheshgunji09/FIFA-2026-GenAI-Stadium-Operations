import { useState } from 'react';
import { gates, sections, facilities, getDensityColor, getDensityLabel, stadiumMeta } from '../data/stadiumLayout.js';
import './StadiumMap.css';

const facilityEmoji = {
  food: '🍔',
  restroom: '🚻',
  medical: '🏥',
  merchandise: '🛍️',
  info: 'ℹ️',
  transport: '🚆',
  accessibility: '♿',
  recycle: '♻️',
  water: '💧',
};

export default function StadiumMap() {
  const [tooltip, setTooltip] = useState(null);
  const [tooltipPos, setTooltipPos] = useState({ x: 0, y: 0 });

  const svgW = 500;
  const svgH = 400;
  const cx = svgW / 2;
  const cy = svgH / 2;
  const rx = 210;
  const ry = 165;

  const toSvgX = (pct) => ((pct / 100) * (rx * 2)) + (cx - rx);
  const toSvgY = (pct) => ((pct / 100) * (ry * 2)) + (cy - ry);

  const handleSectionHover = (section, e) => {
    const rect = e.currentTarget.closest('.stadium-svg-wrapper').getBoundingClientRect();
    setTooltip(section);
    setTooltipPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top - 10,
    });
  };

  const handleSectionLeave = () => {
    setTooltip(null);
  };

  return (
    <div className="stadium-map-container">
      <div className="stadium-map-header">
        <div>
          <div className="stadium-map-title">
            <span className="live-dot" />
            Live Stadium View
          </div>
          <div className="stadium-map-subtitle">
            {stadiumMeta.name} • {stadiumMeta.match}
          </div>
        </div>
        <div className="stadium-map-subtitle">{stadiumMeta.kickoff} ET</div>
      </div>

      <div className="stadium-svg-wrapper" style={{ position: 'relative' }}>
        <svg
          className="stadium-svg"
          viewBox={`0 0 ${svgW} ${svgH}`}
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Stadium outer glow */}
            <filter id="stadiumGlow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="6" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            {/* Field gradient */}
            <linearGradient id="fieldGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#166534" />
              <stop offset="50%" stopColor="#15803d" />
              <stop offset="100%" stopColor="#166534" />
            </linearGradient>
            {/* Section glow filter */}
            <filter id="sectionGlow">
              <feGaussianBlur stdDeviation="2" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            {/* Gate glow */}
            <filter id="gateGlow">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            {/* Background radial */}
            <radialGradient id="bgRadial" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(59, 130, 246, 0.06)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>

          {/* Background */}
          <rect width={svgW} height={svgH} fill="url(#bgRadial)" />

          {/* Stadium oval outline */}
          <ellipse
            cx={cx}
            cy={cy}
            rx={rx}
            ry={ry}
            fill="none"
            stroke="rgba(59, 130, 246, 0.25)"
            strokeWidth="2.5"
            filter="url(#stadiumGlow)"
          />
          <ellipse
            cx={cx}
            cy={cy}
            rx={rx - 8}
            ry={ry - 8}
            fill="rgba(15, 23, 42, 0.4)"
            stroke="rgba(59, 130, 246, 0.1)"
            strokeWidth="1"
          />

          {/* Sections */}
          {sections.map((sec) => {
            const sx = toSvgX(sec.x);
            const sy = toSvgY(sec.y);
            const sw = (sec.w / 100) * (rx * 2);
            const sh = (sec.h / 100) * (ry * 2);
            const color = getDensityColor(sec.density);
            return (
              <g key={sec.id}>
                <rect
                  className="map-section"
                  x={sx}
                  y={sy}
                  width={sw}
                  height={sh}
                  rx={4}
                  ry={4}
                  fill={color}
                  fillOpacity={0.35}
                  stroke={color}
                  strokeWidth={1.2}
                  filter="url(#sectionGlow)"
                  onMouseEnter={(e) => handleSectionHover(sec, e)}
                  onMouseMove={(e) => handleSectionHover(sec, e)}
                  onMouseLeave={handleSectionLeave}
                />
                <text
                  className="map-section-label"
                  x={sx + sw / 2}
                  y={sy + sh / 2}
                >
                  {sec.label}
                </text>
              </g>
            );
          })}

          {/* Field */}
          <rect
            className="stadium-field"
            x={cx - 55}
            y={cy - 30}
            width={110}
            height={60}
            fill="url(#fieldGrad)"
            stroke="rgba(255,255,255,0.3)"
            strokeWidth={1}
          />
          {/* Field markings */}
          <line x1={cx} y1={cy - 30} x2={cx} y2={cy + 30} stroke="rgba(255,255,255,0.25)" strokeWidth={0.8} />
          <circle cx={cx} cy={cy} r={12} fill="none" stroke="rgba(255,255,255,0.25)" strokeWidth={0.8} />
          <circle cx={cx} cy={cy} r={1.5} fill="rgba(255,255,255,0.4)" />

          {/* Gates */}
          {gates.map((gate) => {
            const gx = toSvgX(gate.x);
            const gy = toSvgY(gate.y);
            const gateColor = gate.status === 'closed' ? '#64748b' : getDensityColor(
              gate.capacity === 'high' ? 0.85 : gate.capacity === 'medium' ? 0.65 : 0.3
            );
            return (
              <g key={gate.id} className="map-gate">
                <circle
                  cx={gx}
                  cy={gy}
                  r={14}
                  fill={gateColor}
                  fillOpacity={0.2}
                  stroke={gateColor}
                  strokeWidth={2}
                  filter="url(#gateGlow)"
                />
                <circle
                  cx={gx}
                  cy={gy}
                  r={10}
                  fill={gateColor}
                  fillOpacity={0.6}
                />
                <text className="map-gate-label" x={gx} y={gy}>
                  {gate.label.replace('Gate ', '')}
                </text>
              </g>
            );
          })}

          {/* Facilities */}
          {facilities.map((fac) => {
            const fx = toSvgX(fac.x);
            const fy = toSvgY(fac.y);
            return (
              <g key={fac.id} className="map-facility">
                <circle
                  cx={fx}
                  cy={fy}
                  r={9}
                  fill="rgba(15, 23, 42, 0.8)"
                  stroke="rgba(255,255,255,0.15)"
                  strokeWidth={0.8}
                />
                <text
                  className="map-facility-icon"
                  x={fx}
                  y={fy + 1}
                >
                  {facilityEmoji[fac.type] || '📍'}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Tooltip */}
        {tooltip && (
          <div
            className="map-tooltip"
            style={{
              left: tooltipPos.x,
              top: tooltipPos.y,
              transform: 'translate(-50%, -100%)',
            }}
          >
            <div className="map-tooltip-title">Section {tooltip.label}</div>
            <div className="map-tooltip-row">
              <span>Zone</span>
              <span>{tooltip.zone.replace(/-/g, ' ')}</span>
            </div>
            <div className="map-tooltip-row">
              <span>Density</span>
              <span style={{ color: getDensityColor(tooltip.density) }}>
                {getDensityLabel(tooltip.density)} ({Math.round(tooltip.density * 100)}%)
              </span>
            </div>
            <div className="density-bar">
              <div
                className="density-bar-fill"
                style={{
                  width: `${tooltip.density * 100}%`,
                  background: getDensityColor(tooltip.density),
                }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Legend */}
      <div className="stadium-legend">
        <div className="legend-group">
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#ef4444' }} />
            <span>Critical</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#f59e0b' }} />
            <span>Moderate</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#10b981' }} />
            <span>Normal</span>
          </div>
          <div className="legend-item">
            <div className="legend-color" style={{ background: '#06b6d4' }} />
            <span>Low</span>
          </div>
        </div>
        <div className="legend-divider" />
        <div className="legend-group">
          <div className="legend-item">
            <div className="legend-icon">🍔</div>
            <span>Food</span>
          </div>
          <div className="legend-item">
            <div className="legend-icon">🚻</div>
            <span>Restroom</span>
          </div>
          <div className="legend-item">
            <div className="legend-icon">🏥</div>
            <span>Medical</span>
          </div>
          <div className="legend-item">
            <div className="legend-icon">🚆</div>
            <span>Transport</span>
          </div>
          <div className="legend-item">
            <div className="legend-icon">♿</div>
            <span>Access</span>
          </div>
        </div>
      </div>
    </div>
  );
}
