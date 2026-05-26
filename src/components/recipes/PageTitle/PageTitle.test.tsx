import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { PageTitle } from './PageTitle';
import type { PageTitleRecipeProps } from './PageTitle.types';

const defaultProps: PageTitleRecipeProps = {
  title: 'Dashboard Overview',
  description: 'Monitor your key metrics and manage your team.',
  actions: [
    { label: 'Create new', onClick: vi.fn() },
    { label: 'Export', onClick: vi.fn(), variant: 'outline' },
    { label: 'Settings', onClick: vi.fn(), variant: 'ghost' },
  ],
};

describe('PageTitle', () => {
  it('renders the heading, description, and all three action buttons', () => {
    render(<PageTitle {...defaultProps} />);

    expect(screen.getByRole('heading', { level: 1, name: 'Dashboard Overview' })).toBeInTheDocument();
    expect(screen.getByText('Monitor your key metrics and manage your team.')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Create new' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Export' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Settings' })).toBeInTheDocument();
  });

  it('renders the badge when provided', () => {
    render(<PageTitle {...defaultProps} badge={{ label: 'Beta', variant: 'secondary' }} />);

    expect(screen.getByText('Beta')).toBeInTheDocument();
  });

  it('does not render a badge when omitted', () => {
    render(<PageTitle {...defaultProps} />);

    expect(screen.queryByText('Beta')).not.toBeInTheDocument();
  });

  it('renders the actions list with the default accessible label', () => {
    render(<PageTitle {...defaultProps} />);

    expect(screen.getByRole('list', { name: 'actions' })).toBeInTheDocument();
  });

  it('renders the actions list with a custom accessible label', () => {
    render(<PageTitle {...defaultProps} actionsLabel="page actions" />);

    expect(screen.getByRole('list', { name: 'page actions' })).toBeInTheDocument();
  });

  it('calls onClick when an action button is clicked', async () => {
    const onClick = vi.fn();
    render(
      <PageTitle
        {...defaultProps}
        actions={[
          { label: 'Create new', onClick },
          { label: 'Export', onClick: vi.fn() },
          { label: 'Settings', onClick: vi.fn() },
        ]}
      />
    );

    await userEvent.click(screen.getByRole('button', { name: 'Create new' }));

    expect(onClick).toHaveBeenCalledOnce();
  });
});
