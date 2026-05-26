import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';

import { PageTitle } from './PageTitle';

describe('PageTitle', () => {
  it('renders heading, description, badge, and three actions', () => {
    const actions = [
      { label: 'First', onClick: vi.fn() },
      { label: 'Second', onClick: vi.fn() },
      { label: 'Third', onClick: vi.fn() },
    ] as const;

    render(
      <PageTitle
        title="Page title"
        description="This is a description."
        badge={{ label: 'New' }}
        actions={actions}
      />,
    );

    expect(screen.getByRole('heading', { level: 1, name: 'Page title' })).toBeInTheDocument();
    expect(screen.getByText('This is a description.')).toBeInTheDocument();
    expect(screen.getByText('New')).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(3);
    expect(screen.getByRole('button', { name: 'Second' })).toBeInTheDocument();
  });

  it('invokes an action callback when a button is clicked', () => {
    const onClick = vi.fn();
    const actions = [
      { label: 'One', onClick },
      { label: 'Two', onClick: () => {} },
      { label: 'Three', onClick: () => {} },
    ] as const;

    render(<PageTitle title="Page title" description="This is a description." actions={actions} />);

    fireEvent.click(screen.getByRole('button', { name: 'One' }));
    expect(onClick).toHaveBeenCalledTimes(1);
  });
});
