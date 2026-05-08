import React from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { ArticleCard } from './ArticleCard';

const defaultProps = {
  title: 'Test Title',
  description: 'Test Description',
  footerText: 'Test Footer Text',
  buttonConfig: {
    label: 'Read more',
    onClick: () => {},
  },
  imageConfig: {
    alt: 'Test Image',
    src: 'https://placehold.co/400',
    height: 400,
    width: 400,
  },
};

describe('ArticleCard', () => {
  it('should render', () => {
    render(<ArticleCard {...defaultProps} />);
    expect(screen.getByText('Test Title')).toBeInTheDocument();
    expect(screen.getByText('Test Description')).toBeInTheDocument();
    expect(screen.getByText('Test Footer Text')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Read more' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: 'Test Image' })).toBeInTheDocument();
  });
});
