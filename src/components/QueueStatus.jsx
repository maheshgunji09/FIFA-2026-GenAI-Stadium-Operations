import { TrendingUp, TrendingDown, Minus, DoorOpen } from 'lucide-react';
import { gates } from '../data/stadiumLayout.js';
import './QueueStatus.css';

export default function QueueStatus() {
  // Find the gate with the shortest wait (open gates only)
  const openGates = gates.filter((g) => g.status === 'open');
  const bestGate = openGates.reduce(
    (best, g) => (g.queueMinutes < best.queueMinutes ? g : best),
    openGates[0]
  );

  const TrendIcon = ({ trend }) => {
    if (trend === 'up') return <TrendingUp size={12} className="trend-up" />;
    if (trend === 'down') return <TrendingDown size={12} className="trend-down" />;
    return <Minus size={12} className="trend-stable" />;
  };

  return (
    <div className="queue-status">
      <div className="queue-status-header">
        <div className="queue-status-title">
          <DoorOpen size={16} />
          Gate Queue Status
        </div>
        <div className="queue-status-subtitle">Live • {openGates.length}/{gates.length} open</div>
      </div>

      <div className="queue-cards">
        {gates.map((gate) => (
          <div key={gate.id} className={`queue-card ${gate.capacity}`}>
            {bestGate && gate.id === bestGate.id && (
              <span className="best-gate-badge">Best</span>
            )}
            <div className="queue-card-label">{gate.label}</div>
            <div className="queue-card-time">
              {gate.status === 'closed' ? '—' : gate.queueMinutes}
            </div>
            <div className="queue-card-unit">
              {gate.status === 'closed' ? '' : 'min'}
            </div>
            <div className="queue-card-status">
              {gate.status === 'open' ? 'Open' : 'Closed'}
            </div>
            <div className="queue-card-trend">
              <TrendIcon trend={gate.trend} />
              <span>{gate.trend}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
