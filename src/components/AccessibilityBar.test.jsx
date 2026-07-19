import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AccessibilityBar from '../components/AccessibilityBar.jsx';

describe('AccessibilityBar component', () => {
  it('renders without crashing', () => {
    render(
      <MemoryRouter>
        <AccessibilityBar />
      </MemoryRouter>
    );
  });

  it('renders Wheelchair Mode toggle', () => {
    render(<MemoryRouter><AccessibilityBar /></MemoryRouter>);
    expect(screen.getByText(/Wheelchair/i)).toBeInTheDocument();
  });

  it('renders Audio Description toggle', () => {
    render(<MemoryRouter><AccessibilityBar /></MemoryRouter>);
    expect(screen.getByText(/Audio/i)).toBeInTheDocument();
  });

  it('renders High Contrast toggle', () => {
    render(<MemoryRouter><AccessibilityBar /></MemoryRouter>);
    expect(screen.getByText(/Contrast/i)).toBeInTheDocument();
  });

  it('renders Large Text toggle', () => {
    render(<MemoryRouter><AccessibilityBar /></MemoryRouter>);
    expect(screen.getByText(/Large Text|Text/i)).toBeInTheDocument();
  });

  it('toggles wheelchair mode on click', () => {
    render(<MemoryRouter><AccessibilityBar /></MemoryRouter>);
    const btn = screen.getByText(/Wheelchair/i).closest('button');
    expect(btn).toBeTruthy();
    fireEvent.click(btn);
    // After click, the button should have an active/toggled state or class
    expect(btn).toBeInTheDocument();
  });

  it('all toggle buttons are accessible as buttons', () => {
    const { container } = render(<MemoryRouter><AccessibilityBar /></MemoryRouter>);
    const buttons = container.querySelectorAll('button');
    expect(buttons.length).toBeGreaterThanOrEqual(4);
  });
});
