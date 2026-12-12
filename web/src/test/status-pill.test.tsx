import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { STATUS, StatusPill, type StatusKind } from '@/components/status/StatusPill';

describe('StatusPill', () => {
  it('renders the text label next to an icon', () => {
    const { container } = render(<StatusPill status="late" />);
    expect(screen.getByText('Late')).toBeInTheDocument();
    expect(container.querySelector('svg')).not.toBeNull();
  });

  it('never relies on colour alone: every status has a label and an icon', () => {
    for (const kind of Object.keys(STATUS) as StatusKind[]) {
      expect(STATUS[kind].label.length).toBeGreaterThan(0);
      expect(STATUS[kind].icon).toBeTruthy();
    }
  });

  it('accepts a custom label', () => {
    render(<StatusPill status="late" label="Late · 14 min" />);
    expect(screen.getByText('Late · 14 min')).toBeInTheDocument();
  });
});
