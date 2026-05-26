import React from 'react'
import { describe, expect, it, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PageTitle } from './PageTitle'

const actions = [
  { label: 'Save draft', onClick: vi.fn() },
  { label: 'Preview', onClick: vi.fn() },
  { label: 'Publish', onClick: vi.fn(), variant: 'secondary' as const },
] as const

describe('PageTitle', () => {
  it('renders heading, description, badge, and three actions', () => {
    render(
      <PageTitle
        title="Site overview"
        description="Manage your page content and publish updates in one place."
        badgeText="Draft"
        actions={actions}
      />
    )

    expect(
      screen.getByRole('heading', { level: 1, name: 'Site overview' })
    ).toBeInTheDocument()
    expect(
      screen.getByText('Manage your page content and publish updates in one place.')
    ).toBeInTheDocument()
    expect(screen.getByText('Draft')).toBeInTheDocument()
    expect(screen.getByRole('list', { name: /page actions/i })).toBeInTheDocument()
    expect(screen.getAllByRole('button')).toHaveLength(3)
  })

  it('does not render a badge when badgeText is omitted', () => {
    render(
      <PageTitle
        title="Page manager"
        description="Edit the page details below."
        actions={actions}
      />
    )

    expect(screen.queryByText('Draft')).not.toBeInTheDocument()
  })
})
