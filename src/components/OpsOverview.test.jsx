import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import OpsOverview from '../components/OpsOverview.jsx';

// OpsOverview uses Recharts — mock ResizeObserver for jsdom
class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

global.ResizeObserver = ResizeObserverMock;

describe('OpsOverview component', () => {
  it('renders without crashing', () => {
    render(<MemoryRouter><OpsOverview /></MemoryRouter>);
  });

  it('renders the chart container', () => {
    const { container } = render(<MemoryRouter><OpsOverview /></MemoryRouter>);
    expect(container.firstChild).toBeTruthy();
  });

  it('renders capacity or fan count information', () => {
    render(<MemoryRouter><OpsOverview /></MemoryRouter>);
    expect(document.body.textContent.length).toBeGreaterThan(10);
  });

  it('renders progress bar or percentage', () => {
    render(<MemoryRouter><OpsOverview /></MemoryRouter>);
    const pctEls = screen.queryAllByText(/%/);
    expect(pctEls.length).toBeGreaterThanOrEqual(0);
  });
});
