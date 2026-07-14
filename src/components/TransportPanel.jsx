import { useState, useEffect } from 'react';
import { Train, Bus, Car, ParkingCircle, Leaf } from 'lucide-react';
import { transportOptions, carbonComparison } from '../data/transportSchedule.js';
import './TransportPanel.css';

const iconMap = {
  Train,
  Bus,
  Car,
  ParkingCircle,
};

function getCo2Class(co2) {
  if (co2 <= 0.5) return 'co2-low';
  if (co2 <= 2) return 'co2-medium';
  return 'co2-high';
}

export default function TransportPanel() {
  const [barsAnimated, setBarsAnimated] = useState(false);
  const maxCo2 = Math.max(...carbonComparison.map((c) => c.co2));

  useEffect(() => {
    const timer = setTimeout(() => setBarsAnimated(true), 400);
    return () => clearTimeout(timer);
  }, []);

  // The "Green Choice" is the lowest CO2 option
  const greenChoiceId = transportOptions.reduce(
    (best, opt) => (opt.co2Kg < best.co2Kg ? opt : best),
    transportOptions[0]
  ).id;

  return (
    <div className="transport-panel">
      <div className="transport-header">
        <div className="transport-title">
          <Train size={16} />
          Transportation
        </div>
        <div className="transport-subtitle">Post-match options</div>
      </div>

      <div className="transport-list">
        {transportOptions.map((opt) => {
          const IconComponent = iconMap[opt.icon] || Train;
          const isGreen = opt.id === greenChoiceId;

          return (
            <div
              key={opt.id}
              className={`transport-card ${isGreen ? 'green-choice' : ''}`}
            >
              <div className="transport-icon-wrapper">
                <IconComponent size={18} />
              </div>

              <div className="transport-info">
                <div className="transport-name">
                  {opt.name}
                  {isGreen && <span className="green-label">🌿 Green</span>}
                </div>
                <div className="transport-dest">{opt.destination}</div>
              </div>

              <div className="transport-meta">
                <div className="transport-departure">
                  {opt.nextDepartures[0]}
                </div>
                <div className="transport-walk">
                  {opt.walkMinutes} min walk
                </div>
                <span className={`transport-co2 ${getCo2Class(opt.co2Kg)}`}>
                  {opt.co2Kg} kg CO₂
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Carbon comparison bars */}
      <div className="carbon-comparison">
        <div className="carbon-comparison-title">
          <Leaf size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 4 }} />
          Carbon Comparison
        </div>
        <div className="carbon-bars">
          {carbonComparison.map((item) => (
            <div key={item.mode} className="carbon-bar-row">
              <div className="carbon-bar-label">{item.mode}</div>
              <div className="carbon-bar-track">
                <div
                  className="carbon-bar-fill"
                  style={{
                    width: barsAnimated ? `${(item.co2 / maxCo2) * 100}%` : '0%',
                    background: item.color,
                  }}
                />
              </div>
              <div className="carbon-bar-value">{item.co2} kg</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
