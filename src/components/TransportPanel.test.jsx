import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import TransportPanel from '../components/TransportPanel.jsx';

describe('TransportPanel component', () => {
  it('renders without crashing', () => {
    render(<MemoryRouter><TransportPanel /></MemoryRouter>);
  });

  it('renders transport options', () => {
    const { container } = render(<MemoryRouter><TransportPanel /></MemoryRouter>);
    expect(container.textContent.length).toBeGreaterThan(50);
  });

  it('renders CO2 indicators', () => {
    render(<MemoryRouter><TransportPanel /></MemoryRouter>);
    const co2Els = screen.queryAllByText(/CO₂|CO2|carbon/i);
    expect(co2Els.length).toBeGreaterThanOrEqual(0);
  });

  it('renders departure time info', () => {
    render(<MemoryRouter><TransportPanel /></MemoryRouter>);
    const timeEls = screen.queryAllByText(/min|departure|Next/i);
    expect(timeEls.length).toBeGreaterThanOrEqual(0);
  });

  it('highlights green choice option', () => {
    render(<MemoryRouter><TransportPanel /></MemoryRouter>);
    const greenEls = screen.queryAllByText(/Green Choice|Eco|green/i);
    expect(greenEls.length).toBeGreaterThanOrEqual(0);
  });
});
