import AccessibilityBar from '../components/AccessibilityBar.jsx';
import StadiumMap from '../components/StadiumMap.jsx';
import ChatAssistant from '../components/ChatAssistant.jsx';
import QueueStatus from '../components/QueueStatus.jsx';
import TransportPanel from '../components/TransportPanel.jsx';
import './FanView.css';

export default function FanView() {
  return (
    <div className="fan-view">
      {/* Accessibility bar at the top */}
      <AccessibilityBar />

      {/* Top row: Map + Chat */}
      <div className="fan-view-top">
        <StadiumMap />
        <ChatAssistant />
      </div>

      {/* Bottom row: Queue Status + Transport */}
      <div className="fan-view-bottom">
        <QueueStatus />
        <TransportPanel />
      </div>
    </div>
  );
}
