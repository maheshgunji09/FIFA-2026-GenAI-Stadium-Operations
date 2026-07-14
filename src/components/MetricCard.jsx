import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import './MetricCard.css';

export default function MetricCard({ icon: Icon, label, value, suffix, trend, trendValue, color = 'primary', size = 'default' }) {
  const trendIcon = trend === 'up' ? TrendingUp : trend === 'down' ? TrendingDown : Minus;
  const trendClass = trend === 'up' ? 'trend--up' : trend === 'down' ? 'trend--down' : 'trend--stable';

  return (
    <div className={`metric-card glass-card metric-card--${size}`}>
      <div className="metric-header">
        <div className={`metric-icon metric-icon--${color}`}>
          {Icon && <Icon size={size === 'compact' ? 16 : 20} />}
        </div>
        {trend && (
          <div className={`metric-trend ${trendClass}`}>
            {trendIcon && (() => { const TIcon = trendIcon; return <TIcon size={14} />; })()}
            {trendValue && <span>{trendValue}</span>}
          </div>
        )}
      </div>
      <div className="metric-body">
        <div className="metric-value mono">
          {typeof value === 'number' ? value.toLocaleString() : value}
          {suffix && <span className="metric-suffix">{suffix}</span>}
        </div>
        <div className="metric-label">{label}</div>
      </div>
    </div>
  );
}
