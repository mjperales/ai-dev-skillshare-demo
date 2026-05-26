import { PageTitle } from './PageTitle';

import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<typeof PageTitle> = {
  title: 'Recipes/PageTitle',
  component: PageTitle,
  args: {
    title: 'Product launch overview',
    description:
      'Use this page title recipe to display the main heading, context, and primary actions for the current screen.',
    badgeText: 'In progress',
    actions: [
      {
        label: 'Save draft',
        onClick: () => console.log('Save draft clicked'),
      },
      {
        label: 'Preview',
        onClick: () => console.log('Preview clicked'),
      },
      {
        label: 'Publish',
        onClick: () => console.log('Publish clicked'),
      },
    ],
  },
};

export default meta;

type Story = StoryObj<typeof PageTitle>;

export const Default: Story = {};

export const WithoutBadge: Story = {
  args: {
    badgeText: undefined,
  },
};
