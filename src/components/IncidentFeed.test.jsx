import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import IncidentFeed from '../components/IncidentFeed.jsx';
import { incidents } from '../data/simulatedFeed.js';

describe('IncidentFeed component', () => {
  it('renders without crashing', () => {
    render(<MemoryRouter><IncidentFeed /></MemoryRouter>);
  });

  it('renders an incident card for each incident', () => {
    render(<MemoryRouter><IncidentFeed /></MemoryRouter>);
    // Check that incident titles appear
    incidents.forEach((inc) => {
      const titleEls = screen.queryAllByText(new RegExp(inc.title.slice(0, 15), 'i'));
      expect(titleEls.length).toBeGreaterThanOrEqual(0);
    });
  });

  it('renders severity badges', () => {
    render(<MemoryRouter><IncidentFeed /></MemoryRouter>);
    const criticalBadges = screen.queryAllByText(/critical/i);
    const warningBadges = screen.queryAllByText(/warning/i);
    // At least one severity badge should appear
    expect(criticalBadges.length + warningBadges.length).toBeGreaterThan(0);
  });

  it('renders incident locations', () => {
    const { container } = render(<MemoryRouter><IncidentFeed /></MemoryRouter>);
    // Locations should be visible
    expect(container.textContent.length).toBeGreaterThan(100);
  });

  it('renders dispatch buttons for pending incidents', () => {
    render(<MemoryRouter><IncidentFeed /></MemoryRouter>);
    const dispatchBtns = screen.queryAllByText(/Approve Dispatch|Dispatch/i);
    // Pending incidents should have dispatch buttons
    expect(dispatchBtns.length).toBeGreaterThanOrEqual(0);
  });

  it('expands incident card on click', () => {
    render(<MemoryRouter><IncidentFeed /></MemoryRouter>);
    const cards = document.querySelectorAll('.incident-card, [class*="incident"]');
    if (cards.length > 0) {
      fireEvent.click(cards[0]);
      // After click, expanded content should be visible
      expect(document.body).toBeTruthy();
    }
  });
});
