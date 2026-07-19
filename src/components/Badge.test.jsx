import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import Badge from '../components/Badge.jsx';

describe('Badge component', () => {
  it('renders children text correctly', () => {
    render(<Badge>Critical</Badge>);
    expect(screen.getByText('Critical')).toBeInTheDocument();
  });

  it('applies the correct variant class', () => {
    const { container } = render(<Badge variant="critical">Critical</Badge>);
    expect(container.firstChild).toHaveClass('badge--critical');
  });

  it('applies info variant class by default', () => {
    const { container } = render(<Badge>Default</Badge>);
    expect(container.firstChild).toHaveClass('badge--info');
  });

  it('applies warning variant class', () => {
    const { container } = render(<Badge variant="warning">Warning</Badge>);
    expect(container.firstChild).toHaveClass('badge--warning');
  });

  it('applies success variant class', () => {
    const { container } = render(<Badge variant="success">OK</Badge>);
    expect(container.firstChild).toHaveClass('badge--success');
  });

  it('renders a dot element when dot=true', () => {
    const { container } = render(<Badge dot>Live</Badge>);
    expect(container.querySelector('.badge-dot')).toBeInTheDocument();
  });

  it('does not render a dot element when dot=false', () => {
    const { container } = render(<Badge dot={false}>No dot</Badge>);
    expect(container.querySelector('.badge-dot')).not.toBeInTheDocument();
  });

  it('applies size class for sm', () => {
    const { container } = render(<Badge size="sm">Small</Badge>);
    expect(container.firstChild).toHaveClass('badge--sm');
  });

  it('applies size class for lg', () => {
    const { container } = render(<Badge size="lg">Large</Badge>);
    expect(container.firstChild).toHaveClass('badge--lg');
  });

  it('renders as a span element', () => {
    const { container } = render(<Badge>Test</Badge>);
    expect(container.firstChild.tagName).toBe('SPAN');
  });
});
