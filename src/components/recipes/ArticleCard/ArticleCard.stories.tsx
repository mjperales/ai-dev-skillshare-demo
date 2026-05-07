import React from 'react'
import { ArticleCard } from './ArticleCard'
import { Meta } from '@storybook/nextjs-vite'

const meta = {
  title: 'Recipes/ArticleCard',
  component: ArticleCard,
} satisfies Meta<typeof ArticleCard>

export default meta

export const Default = () => <ArticleCard title="Test Title" description="[Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.]" footerText="Test Footer Text" />