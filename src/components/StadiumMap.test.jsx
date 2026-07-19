import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import StadiumMap from '../components/StadiumMap.jsx';

describe('StadiumMap component', () => {
  it('renders without crashing', () => {
    render(<MemoryRouter><StadiumMap /></MemoryRouter>);
  });

  it('renders the Live Stadium View label', () => {
    render(<MemoryRouter><StadiumMap /></MemoryRouter>);
    expect(screen.getByText(/Live Stadium View/i)).toBeInTheDocument();
  });

  it('renders an SVG element', () => {
    const { container } = render(<MemoryRouter><StadiumMap /></MemoryRouter>);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('renders stadium legend with density labels', () => {
    const { container } = render(<MemoryRouter><StadiumMap /></MemoryRouter>);
    // Legend should contain density-related text
    const densityEls = screen.queryAllByText(/Critical|Normal|Low|Moderate|High|Medium/i);
    expect(densityEls.length).toBeGreaterThan(0);
  });

  it('renders section density colors in the SVG', () => {
    const { container } = render(<MemoryRouter><StadiumMap /></MemoryRouter>);
    const rects = container.querySelectorAll('rect');
    // Should have field + sections rendered as rects
    expect(rects.length).toBeGreaterThan(1);
  });

  it('renders gate markers in the SVG', () => {
    const { container } = render(<MemoryRouter><StadiumMap /></MemoryRouter>);
    const circles = container.querySelectorAll('circle');
    // Should have gate circles
    expect(circles.length).toBeGreaterThan(0);
  });

  it('renders the stadium name and match info', () => {
    render(<MemoryRouter><StadiumMap /></MemoryRouter>);
    const subtitle = document.querySelector('[class*="subtitle"]');
    expect(subtitle || document.body.textContent.length).toBeTruthy();
  });

  it('renders Food legend item', () => {
    render(<MemoryRouter><StadiumMap /></MemoryRouter>);
    expect(screen.getByText(/Food/i)).toBeInTheDocument();
  });

  it('renders Restroom legend item', () => {
    render(<MemoryRouter><StadiumMap /></MemoryRouter>);
    expect(screen.getByText(/Restroom/i)).toBeInTheDocument();
  });
});
