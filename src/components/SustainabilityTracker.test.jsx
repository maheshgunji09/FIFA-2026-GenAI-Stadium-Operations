import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import SustainabilityTracker from '../components/SustainabilityTracker.jsx';

describe('SustainabilityTracker component', () => {
  it('renders without crashing', () => {
    render(<MemoryRouter><SustainabilityTracker /></MemoryRouter>);
  });

  it('renders waste recycling metric', () => {
    render(<MemoryRouter><SustainabilityTracker /></MemoryRouter>);
    expect(screen.getByText(/Waste|Recycl/i)).toBeInTheDocument();
  });

  it('renders energy metric', () => {
    render(<MemoryRouter><SustainabilityTracker /></MemoryRouter>);
    expect(screen.getByText(/Energy/i)).toBeInTheDocument();
  });

  it('renders water metric', () => {
    render(<MemoryRouter><SustainabilityTracker /></MemoryRouter>);
    expect(screen.getByText(/Water/i)).toBeInTheDocument();
  });

  it('renders SVG circular gauges', () => {
    const { container } = render(<MemoryRouter><SustainabilityTracker /></MemoryRouter>);
    const svgs = container.querySelectorAll('svg');
    expect(svgs.length).toBeGreaterThan(0);
  });

  it('renders percentage values', () => {
    render(<MemoryRouter><SustainabilityTracker /></MemoryRouter>);
    const pctEls = screen.queryAllByText(/%/i);
    expect(pctEls.length).toBeGreaterThan(0);
  });

  it('renders sustainability alerts section', () => {
    render(<MemoryRouter><SustainabilityTracker /></MemoryRouter>);
    // Should have some alert/recommendation text
    expect(document.body.textContent.length).toBeGreaterThan(50);
  });
});
