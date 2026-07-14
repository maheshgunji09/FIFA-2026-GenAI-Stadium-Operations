import './Badge.css';

export default function Badge({ variant = 'info', children, size = 'default', dot = false }) {
  return (
    <span className={`badge badge--${variant} badge--${size}`}>
      {dot && <span className="badge-dot" />}
      {children}
    </span>
  );
}
