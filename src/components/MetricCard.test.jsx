import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import MetricCard from '../components/MetricCard.jsx';
import { Users } from 'lucide-react';

describe('MetricCard component', () => {
  it('renders label correctly', () => {
    render(<MetricCard label="Total Fans" value={77600} />);
    expect(screen.getByText('Total Fans')).toBeInTheDocument();
  });

  it('renders numeric value with locale formatting', () => {
    render(<MetricCard label="Fans" value={77600} />);
    // Should render the number (formatted or raw)
    const el = screen.getByText(/77/);
    expect(el).toBeInTheDocument();
  });

  it('renders string value correctly', () => {
    render(<MetricCard label="Status" value="Active" />);
    expect(screen.getByText('Active')).toBeInTheDocument();
  });

  it('renders suffix when provided', () => {
    render(<MetricCard label="Fans" value={100} suffix="/ 1000" />);
    expect(screen.getByText('/ 1000')).toBeInTheDocument();
  });

  it('renders icon when provided', () => {
    const { container } = render(
      <MetricCard label="Users" value={100} icon={Users} />
    );
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('renders trend indicator when trend prop is provided', () => {
    const { container } = render(
      <MetricCard label="Fans" value={100} trend="up" trendValue="+5%" />
    );
    expect(container.querySelector('.metric-trend')).toBeInTheDocument();
  });

  it('does not render trend when trend prop is omitted', () => {
    const { container } = render(<MetricCard label="Fans" value={100} />);
    expect(container.querySelector('.metric-trend')).not.toBeInTheDocument();
  });

  it('applies compact size class', () => {
    const { container } = render(
      <MetricCard label="Fans" value={100} size="compact" />
    );
    expect(container.firstChild).toHaveClass('metric-card--compact');
  });

  it('applies color class to icon container', () => {
    const { container } = render(
      <MetricCard label="Fans" value={100} icon={Users} color="success" />
    );
    expect(container.querySelector('.metric-icon--success')).toBeInTheDocument();
  });
});
