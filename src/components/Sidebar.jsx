import { NavLink, useNavigate } from 'react-router-dom';
import {
  Map, MessageSquare, TrainFront, Accessibility, LayoutDashboard,
  Users, AlertTriangle, Leaf, Bot, Radio, ChevronLeft
} from 'lucide-react';
import './Sidebar.css';

const fanLinks = [
  { to: '/fan', icon: Map, label: 'Stadium Map', end: true },
  { to: '/fan#queue', icon: Radio, label: 'Live Queues' },
  { to: '/fan#transport', icon: TrainFront, label: 'Transportation' },
  { to: '/fan#access', icon: Accessibility, label: 'Accessibility' },
];

const staffLinks = [
  { to: '/staff', icon: LayoutDashboard, label: 'Operations', end: true },
  { to: '/staff#crowd', icon: Users, label: 'Crowd Heatmap' },
  { to: '/staff#incidents', icon: AlertTriangle, label: 'Incidents' },
  { to: '/staff#ai', icon: Bot, label: 'AI Command' },
  { to: '/staff#sustainability', icon: Leaf, label: 'Sustainability' },
];

export default function Sidebar({ isStaff }) {
  const navigate = useNavigate();
  const links = isStaff ? staffLinks : fanLinks;
  
  return (
    <aside className="sidebar glass">
      <div className="sidebar-header">
        <div className="sidebar-logo" onClick={() => navigate('/')}>
          <div className="sidebar-logo-icon">
            <span className="logo-text">S</span>
          </div>
          <div className="sidebar-logo-text">
            <span className="logo-name">StadiumAI</span>
            <span className="logo-tag">FIFA 2026</span>
          </div>
        </div>
      </div>

      <nav className="sidebar-nav">
        <div className="sidebar-section-label">
          {isStaff ? 'Command Center' : 'Fan Companion'}
        </div>
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.end}
            className={({ isActive }) =>
              `sidebar-link ${isActive ? 'sidebar-link--active' : ''}`
            }
          >
            <link.icon size={20} />
            <span>{link.label}</span>
          </NavLink>
        ))}
      </nav>

      <div className="sidebar-footer">
        <div className="sidebar-mode-switch">
          <button
            className={`mode-btn ${!isStaff ? 'mode-btn--active' : ''}`}
            onClick={() => navigate('/fan')}
          >
            Fan
          </button>
          <button
            className={`mode-btn ${isStaff ? 'mode-btn--active' : ''}`}
            onClick={() => navigate('/staff')}
          >
            Staff
          </button>
        </div>
        <button className="sidebar-back" onClick={() => navigate('/')}>
          <ChevronLeft size={16} />
          <span>Back to Home</span>
        </button>
      </div>
    </aside>
  );
}
