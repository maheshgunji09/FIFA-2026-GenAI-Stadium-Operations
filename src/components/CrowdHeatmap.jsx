import { Map, TrendingUp, TrendingDown, Minus, AlertTriangle } from 'lucide-react';
import { zoneMetrics } from '../data/simulatedFeed.js';
import { getDensityColor, getDensityLabel } from '../data/stadiumLayout.js';
import './CrowdHeatmap.css';

function TrendIcon({ trend }) {
  if (trend === 'up') return <TrendingUp size={12} />;
  if (trend === 'down') return <TrendingDown size={12} />;
  return <Minus size={12} />;
}

export default function CrowdHeatmap() {
  return (
    <div className="crowd-heatmap">
      <div className="crowd-heatmap__header">
        <div className="crowd-heatmap__title-group">
          <div className="crowd-heatmap__icon">
            <Map size={20} />
          </div>
          <h3 className="crowd-heatmap__title">Zone Density</h3>
        </div>
        <div className="crowd-heatmap__legend">
          <div className="legend-item">
            <span className="legend-dot" style={{ background: '#06b6d4' }} />
            Low
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ background: '#10b981' }} />
            Normal
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ background: '#f59e0b' }} />
            Moderate
          </div>
          <div className="legend-item">
            <span className="legend-dot" style={{ background: '#ef4444' }} />
            Critical
          </div>
        </div>
      </div>

      <div className="crowd-heatmap__grid">
        {zoneMetrics.map((zone) => {
          const color = getDensityColor(zone.density);
          const label = getDensityLabel(zone.density);
          const isCritical = zone.density >= 0.8;
          const pct = Math.round(zone.density * 100);

          return (
            <div
              key={zone.zone}
              className={`zone-card ${isCritical ? 'zone-card--critical' : ''}`}
              style={{ borderLeftColor: color }}
            >
              <div className="zone-card__top">
                <span className="zone-card__name">{zone.zone}</span>
                <span
                  className="zone-card__badge"
                  style={{
                    background: `${color}18`,
                    color: color,
                  }}
                >
                  {label}
                </span>
              </div>

              <div className="zone-card__density-bar">
                <div
                  className="zone-card__density-fill"
                  style={{
                    width: `${pct}%`,
                    background: `linear-gradient(90deg, ${color}, ${color}cc)`,
                  }}
                />
              </div>

              <div className="zone-card__stats">
                <div className="zone-card__stat">
                  <span className="zone-card__stat-value">{pct}%</span>
                  <span className="zone-card__stat-label">Density</span>
                </div>
                <div className="zone-card__stat">
                  <span className="zone-card__stat-value">
                    {zone.fans.toLocaleString()}
                  </span>
                  <span className="zone-card__stat-label">Fans</span>
                </div>
                <div className="zone-card__stat">
                  <span className={`zone-card__stat-value zone-card__trend--${zone.trend}`}>
                    <TrendIcon trend={zone.trend} />
                  </span>
                  <span className="zone-card__stat-label">Trend</span>
                </div>
                <div className="zone-card__stat">
                  <span className={`zone-card__stat-value ${zone.incidents > 0 ? 'zone-card__incidents' : ''}`}>
                    {zone.incidents > 0 && <AlertTriangle size={12} />}
                    {zone.incidents}
                  </span>
                  <span className="zone-card__stat-label">Incidents</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
