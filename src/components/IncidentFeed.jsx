import { useState } from 'react';
import {
  AlertTriangle, ChevronDown, MapPin, Clock,
  BookOpen, Users, Send, CheckCircle2,
} from 'lucide-react';
import Badge from '../components/Badge.jsx';
import { incidents } from '../data/simulatedFeed.js';
import './IncidentFeed.css';

const severityMap = {
  critical: 'danger',
  warning: 'warning',
  info: 'info',
};

const statusLabels = {
  pending: 'Pending',
  'in-progress': 'In Progress',
  'auto-resolved': 'Resolved',
};

export default function IncidentFeed() {
  const [expandedId, setExpandedId] = useState(null);
  const [dispatched, setDispatched] = useState({});

  const toggle = (id) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  const handleDispatch = (e, id) => {
    e.stopPropagation();
    setDispatched((prev) => ({ ...prev, [id]: true }));
  };

  return (
    <div className="incident-feed">
      <div className="incident-feed__header">
        <div className="incident-feed__title-group">
          <div className="incident-feed__icon">
            <AlertTriangle size={20} />
          </div>
          <h3 className="incident-feed__title">Incident Feed</h3>
        </div>
        <span className="incident-feed__count">
          {incidents.length} incidents
        </span>
      </div>

      <div className="incident-feed__list">
        {incidents.map((inc) => {
          const isOpen = expandedId === inc.id;
          const isDispatched = dispatched[inc.id];

          return (
            <div
              key={inc.id}
              className={`incident-card incident-card--${inc.severity}`}
              onClick={() => toggle(inc.id)}
            >
              <div className="incident-card__summary">
                <div className="incident-card__left">
                  <div className="incident-card__top-row">
                    <Badge variant={severityMap[inc.severity]} size="small" dot>
                      {inc.severity}
                    </Badge>
                    <span className="incident-card__time">
                      <Clock size={10} /> {inc.timestamp}
                    </span>
                    <span className={`status-badge status-badge--${inc.status}`}>
                      {statusLabels[inc.status]}
                    </span>
                  </div>
                  <div className="incident-card__title">{inc.title}</div>
                  <div className="incident-card__location">
                    <MapPin size={10} /> {inc.location}
                  </div>
                </div>
                <ChevronDown
                  size={18}
                  className={`incident-card__chevron ${isOpen ? 'incident-card__chevron--open' : ''}`}
                />
              </div>

              <div className={`incident-card__details ${isOpen ? 'incident-card__details--open' : ''}`}>
                <div className="incident-card__details-inner">
                  <div className="incident-card__divider" />

                  <div className="incident-card__section">
                    <span className="incident-card__section-label">Description</span>
                    <p className="incident-card__section-text">{inc.description}</p>
                  </div>

                  <div className="incident-card__section">
                    <span className="incident-card__section-label">AI Recommendation</span>
                    <p className="incident-card__section-text incident-card__section-text--ai">
                      {inc.aiRecommendation}
                    </p>
                  </div>

                  <div className="incident-card__meta">
                    <div className="incident-card__meta-item">
                      <BookOpen size={12} />
                      {inc.sopReference}
                    </div>
                    <div className="incident-card__meta-item">
                      <Users size={12} />
                      {inc.nearestStaff}
                    </div>
                  </div>

                  {inc.status === 'pending' && (
                    <div className="incident-card__actions">
                      <button
                        className={`incident-card__dispatch-btn ${isDispatched ? 'incident-card__dispatch-btn--dispatched' : ''}`}
                        onClick={(e) => handleDispatch(e, inc.id)}
                      >
                        {isDispatched ? (
                          <>
                            <CheckCircle2 size={14} />
                            Dispatched!
                          </>
                        ) : (
                          <>
                            <Send size={14} />
                            Approve Dispatch
                          </>
                        )}
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
