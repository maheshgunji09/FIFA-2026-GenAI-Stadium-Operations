import { describe, it, expect } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import AICommandQuery from '../components/AICommandQuery.jsx';

describe('AICommandQuery component', () => {
  it('renders without crashing', () => {
    render(<MemoryRouter><AICommandQuery /></MemoryRouter>);
  });

  it('renders the AI command input', () => {
    render(<MemoryRouter><AICommandQuery /></MemoryRouter>);
    const input = screen.getByPlaceholderText(/Ask StadiumAI/i);
    expect(input).toBeInTheDocument();
  });

  it('renders suggestion chips', () => {
    render(<MemoryRouter><AICommandQuery /></MemoryRouter>);
    const chips = document.querySelectorAll(
      '[class*="chip"], [class*="suggestion"]'
    );
    expect(chips.length).toBeGreaterThan(0);
  });

  it('renders the command title', () => {
    render(<MemoryRouter><AICommandQuery /></MemoryRouter>);
    expect(screen.getByText(/AI Command/i)).toBeInTheDocument();
  });

  it('updates input value on typing', () => {
    render(<MemoryRouter><AICommandQuery /></MemoryRouter>);
    const input = screen.getByPlaceholderText(/Ask StadiumAI/i);
    fireEvent.change(input, { target: { value: 'test query' } });
    expect(input.value).toBe('test query');
  });

  it('has a submit button', () => {
    render(<MemoryRouter><AICommandQuery /></MemoryRouter>);
    const btn = document.querySelector('[class*="submit"], button[type="button"]');
    expect(btn || screen.queryByRole('button')).toBeTruthy();
  });

  it('input is accessible with correct type', () => {
    render(<MemoryRouter><AICommandQuery /></MemoryRouter>);
    const input = screen.getByPlaceholderText(/Ask StadiumAI/i);
    expect(input.tagName).toBe('INPUT');
    expect(input.type).toBe('text');
  });
});
