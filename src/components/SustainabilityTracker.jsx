import { Leaf, Recycle, Zap, Droplets } from 'lucide-react';
import { sustainabilityMetrics, sustainabilityAlerts } from '../data/transportSchedule.js';
import './SustainabilityTracker.css';

const gauges = [
  { label: 'Waste Recycled', value: 64, colorClass: 'green', icon: Recycle },
  { label: 'Energy Efficiency', value: 72, colorClass: 'teal', icon: Zap },
  { label: 'Water Saved', value: 45, colorClass: 'emerald', icon: Droplets },
];

const typeIcons = {
  waste: Recycle,
  food: Leaf,
  energy: Zap,
  water: Droplets,
};

function GaugeCircle({ value, colorClass }) {
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="gauge__svg">
      <svg width="80" height="80" viewBox="0 0 80 80">
        <circle
          className="gauge__circle-bg"
          cx="40" cy="40" r={radius}
        />
        <circle
          className={`gauge__circle-fill gauge__circle-fill--${colorClass}`}
          cx="40" cy="40" r={radius}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 40 40)"
        />
      </svg>
      <div className="gauge__value">
        {value}<span>%</span>
      </div>
    </div>
  );
}

export default function SustainabilityTracker() {
  return (
    <div className="sustainability">
      <div className="sustainability__header">
        <div className="sustainability__icon">
          <Leaf size={20} />
        </div>
        <h3 className="sustainability__title">Sustainability</h3>
      </div>

      <div className="sustainability__gauges">
        {gauges.map((g) => (
          <div key={g.label} className="gauge">
            <GaugeCircle value={g.value} colorClass={g.colorClass} />
            <span className="gauge__label">{g.label}</span>
          </div>
        ))}
      </div>

      <div className="sustainability__alerts-title">Active Alerts</div>
      <div className="sustainability__alerts">
        {sustainabilityAlerts.map((alert) => {
          const TypeIcon = typeIcons[alert.type] || Leaf;
          return (
            <div key={alert.id} className="sustainability-alert">
              <TypeIcon size={14} className="sustainability-alert__type-icon" />
              <span className={`sustainability-alert__priority sustainability-alert__priority--${alert.priority}`}>
                {alert.priority}
              </span>
              <span className="sustainability-alert__text">{alert.message}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
