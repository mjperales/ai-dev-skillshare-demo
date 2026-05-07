import React from 'react'
import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { ArticleCard } from './ArticleCard'

describe('ArticleCard', () => {
  it('should render', () => {
    render(<ArticleCard title="Test Title" description="Test Description" footerText="Test Footer Text" />)
    expect(screen.getByText('Test Title')).toBeInTheDocument()
    expect(screen.getByText('Test Description')).toBeInTheDocument()
    expect(screen.getByText('Test Footer Text')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Read more' })).toBeInTheDocument()
  })
})