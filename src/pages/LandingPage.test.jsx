import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import LandingPage from '../pages/LandingPage.jsx';

// Wrap with MemoryRouter since LandingPage uses useNavigate
function renderLanding() {
  return render(
    <MemoryRouter>
      <LandingPage />
    </MemoryRouter>
  );
}

describe('LandingPage', () => {
  it('renders the StadiumAI brand name', () => {
    renderLanding();
    const brandEls = screen.getAllByText(/StadiumAI/i);
    expect(brandEls.length).toBeGreaterThan(0);
  });

  it('renders the FIFA World Cup 2026 context', () => {
    renderLanding();
    expect(screen.getByText(/for the FIFA World Cup 2026/i)).toBeInTheDocument();
  });

  it('renders the Fan Companion entry button', () => {
    renderLanding();
    expect(screen.getByText(/Fan Companion/i)).toBeInTheDocument();
  });

  it('renders the Staff Dashboard entry button', () => {
    renderLanding();
    expect(screen.getByText(/Staff Dashboard/i)).toBeInTheDocument();
  });

  it('renders stadium capacity stat', () => {
    renderLanding();
    expect(screen.getByText(/82,500/i)).toBeInTheDocument();
  });

  it('renders the languages supported stat', () => {
    renderLanding();
    expect(screen.getByText('30+')).toBeInTheDocument();
  });

  it('renders Platform Capabilities section', () => {
    renderLanding();
    expect(screen.getByText(/Platform Capabilities/i)).toBeInTheDocument();
  });

  it('renders Smart Navigation feature card', () => {
    renderLanding();
    expect(screen.getByText(/Smart Navigation/i)).toBeInTheDocument();
  });

  it('renders Crowd Intelligence feature card', () => {
    renderLanding();
    expect(screen.getByText(/Crowd Intelligence/i)).toBeInTheDocument();
  });

  it('renders Accessibility First feature card', () => {
    renderLanding();
    expect(screen.getByText(/Accessibility First/i)).toBeInTheDocument();
  });

  it('renders LIVE badge', () => {
    renderLanding();
    expect(screen.getByText(/LIVE — Match Day/i)).toBeInTheDocument();
  });

  it('has no more than one h1 element (SEO)', () => {
    const { container } = renderLanding();
    const h1s = container.querySelectorAll('h1');
    expect(h1s.length).toBe(1);
  });
});
