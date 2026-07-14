import { useNavigate } from 'react-router-dom';
import {
  Map, LayoutDashboard, Bot, Users, Shield, Leaf, Globe, TrainFront,
  Accessibility, Radio, ArrowRight, Zap, Wifi
} from 'lucide-react';
import './LandingPage.css';

const features = [
  { icon: Map, title: 'Smart Navigation', desc: 'AI-powered real-time routing to seats, food, restrooms, and exits' },
  { icon: Users, title: 'Crowd Intelligence', desc: 'Live queue tracking with predictive congestion alerts' },
  { icon: Globe, title: 'Multilingual AI', desc: '30+ languages with voice and text support' },
  { icon: Accessibility, title: 'Accessibility First', desc: 'Wheelchair routes, audio guidance, and inclusive design' },
  { icon: TrainFront, title: 'Transit Optimizer', desc: 'Integrated transport schedules with carbon tracking' },
  { icon: Shield, title: 'Incident Response', desc: 'Automated detection and SOP-guided dispatch' },
  { icon: Bot, title: 'AI Command Center', desc: 'Natural language queries over live operational data' },
  { icon: Leaf, title: 'Sustainability', desc: 'Waste, energy, and resource optimization tracking' },
];

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      {/* Background Effects */}
      <div className="landing-bg">
        <div className="bg-orb bg-orb--1" />
        <div className="bg-orb bg-orb--2" />
        <div className="bg-orb bg-orb--3" />
        <div className="bg-grid" />
      </div>

      {/* Header */}
      <header className="landing-header">
        <div className="landing-logo">
          <div className="landing-logo-icon">
            <span>S</span>
          </div>
          <span className="landing-logo-text">StadiumAI</span>
        </div>
        <div className="landing-header-right">
          <div className="landing-live">
            <Wifi size={12} className="live-pulse" />
            <span>LIVE — Match Day</span>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="landing-hero">
        <div className="hero-badge">
          <Zap size={14} />
          <span>GenAI-Powered Platform</span>
        </div>
        <h1 className="hero-title">
          <span className="hero-title-line">Intelligent Stadium</span>
          <span className="hero-title-line gradient-text">Operations & Fan Experience</span>
        </h1>
        <p className="hero-subtitle">
          Real-time crowd management, multilingual assistance, and AI-driven decision support
          for the FIFA World Cup 2026.
        </p>

        <div className="hero-actions">
          <button className="hero-btn hero-btn--primary" onClick={() => navigate('/fan')}>
            <Map size={20} />
            <span>Fan Companion</span>
            <ArrowRight size={16} />
          </button>
          <button className="hero-btn hero-btn--secondary" onClick={() => navigate('/staff')}>
            <LayoutDashboard size={20} />
            <span>Staff Dashboard</span>
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="hero-stats stagger-children">
          <div className="hero-stat">
            <span className="hero-stat-value mono">82,500</span>
            <span className="hero-stat-label">Stadium Capacity</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-value mono">30+</span>
            <span className="hero-stat-label">Languages</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-value mono">&lt;200ms</span>
            <span className="hero-stat-label">Response Time</span>
          </div>
          <div className="hero-stat-divider" />
          <div className="hero-stat">
            <span className="hero-stat-value mono">16</span>
            <span className="hero-stat-label">Venues Connected</span>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="landing-features">
        <h2 className="features-title">Platform Capabilities</h2>
        <div className="features-grid stagger-children">
          {features.map((f, i) => (
            <div key={i} className="feature-card glass-card">
              <div className="feature-icon">
                <f.icon size={24} />
              </div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="landing-footer">
        <p>StadiumAI — Generative AI for FIFA World Cup 2026 Venue Operations</p>
      </footer>
    </div>
  );
}
