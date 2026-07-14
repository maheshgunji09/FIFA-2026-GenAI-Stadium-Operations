import { useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Bell, Search, Globe, Clock, Wifi, ChevronDown } from 'lucide-react';
import { stadiumMeta } from '../data/stadiumLayout.js';
import './Header.css';

const languages = [
  { code: 'en', label: 'English', flag: '🇬🇧' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'pt', label: 'Português', flag: '🇧🇷' },
  { code: 'ar', label: 'العربية', flag: '🇸🇦' },
  { code: 'ja', label: '日本語', flag: '🇯🇵' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'te', label: 'తెలుగు', flag: '🇮🇳' },
];

const notifications = [
  { id: 1, text: 'Gate E has been closed — rerouting active', time: '2m ago', type: 'warning' },
  { id: 2, text: 'Medical team dispatched to Section 101', time: '5m ago', type: 'info' },
  { id: 3, text: 'Gate A congestion alert — scanner repair underway', time: '8m ago', type: 'critical' },
];

export default function Header({ isStaff }) {
  const [showLang, setShowLang] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [selectedLang, setSelectedLang] = useState(languages[0]);
  const location = useLocation();

  const pageTitle = isStaff ? 'Command Center' : 'Fan Companion';

  return (
    <header className="header glass">
      <div className="header-left">
        <div className="header-title-group">
          <h1 className="header-title">{pageTitle}</h1>
          <div className="header-meta">
            <span className="header-match">{stadiumMeta.match}</span>
            <span className="header-separator">•</span>
            <span className="header-venue">{stadiumMeta.name}</span>
          </div>
        </div>
      </div>

      <div className="header-right">
        <div className="header-live-badge">
          <Wifi size={12} className="live-dot" />
          <span>LIVE</span>
        </div>

        <div className="header-clock">
          <Clock size={14} />
          <span className="mono">{stadiumMeta.kickoff}</span>
        </div>

        {/* Language Selector */}
        <div className="header-dropdown-wrapper">
          <button
            className="header-btn header-lang-btn"
            onClick={() => { setShowLang(!showLang); setShowNotif(false); }}
          >
            <span>{selectedLang.flag}</span>
            <span className="lang-label">{selectedLang.code.toUpperCase()}</span>
            <ChevronDown size={14} />
          </button>
          {showLang && (
            <div className="header-dropdown glass-card">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  className={`dropdown-item ${selectedLang.code === lang.code ? 'dropdown-item--active' : ''}`}
                  onClick={() => { setSelectedLang(lang); setShowLang(false); }}
                >
                  <span>{lang.flag}</span>
                  <span>{lang.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Notifications */}
        <div className="header-dropdown-wrapper">
          <button
            className="header-btn header-notif-btn"
            onClick={() => { setShowNotif(!showNotif); setShowLang(false); }}
          >
            <Bell size={18} />
            <span className="notif-badge">{notifications.length}</span>
          </button>
          {showNotif && (
            <div className="header-dropdown header-dropdown--notif glass-card">
              <div className="dropdown-header">Notifications</div>
              {notifications.map((n) => (
                <div key={n.id} className={`notif-item notif-item--${n.type}`}>
                  <p className="notif-text">{n.text}</p>
                  <span className="notif-time">{n.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
