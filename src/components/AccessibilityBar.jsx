import { useState } from 'react';
import { Accessibility, Volume2, Contrast, Type } from 'lucide-react';
import './AccessibilityBar.css';

const toggles = [
  { id: 'wheelchair', label: 'Wheelchair Mode', Icon: Accessibility },
  { id: 'audio', label: 'Audio Description', Icon: Volume2 },
  { id: 'contrast', label: 'High Contrast', Icon: Contrast },
  { id: 'largetext', label: 'Large Text', Icon: Type },
];

export default function AccessibilityBar() {
  const [active, setActive] = useState({});

  const handleToggle = (id) => {
    setActive((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="accessibility-bar">
      <span className="accessibility-bar-label">Accessibility</span>
      {toggles.map(({ id, label, Icon }) => (
        <button
          key={id}
          className={`accessibility-toggle ${active[id] ? 'active' : ''}`}
          onClick={() => handleToggle(id)}
          aria-pressed={!!active[id]}
          title={label}
        >
          <span className="toggle-icon">
            <Icon size={14} />
          </span>
          {label}
          <span className="toggle-dot" />
        </button>
      ))}
    </div>
  );
}
