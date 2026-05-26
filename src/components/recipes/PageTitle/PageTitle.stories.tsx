import { PageTitle } from './PageTitle';

import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<typeof PageTitle> = {
  title: 'Recipes/PageTitle',
  component: PageTitle,
  args: {
    title: 'Dashboard Overview',
    badge: {
      label: 'Beta',
      variant: 'secondary',
    },
    description:
      'Monitor your key metrics, track progress, and manage your team from one central place.',
    actions: [
      { label: 'Create new', onClick: () => {} },
      { label: 'Export', onClick: () => {}, variant: 'outline' },
      { label: 'Settings', onClick: () => {}, variant: 'ghost' },
    ],
    actionsLabel: 'actions',
  },
};

export default meta;

type Story = StoryObj<typeof PageTitle>;

export const Default: Story = {};

export const WithoutBadge: Story = {
  args: {
    badge: undefined,
  },
};

export const WithLongText: Story = {
  args: {
    title: 'A Very Long Page Title That Demonstrates How the Heading Wraps Across Multiple Lines',
    description:
      'This is a much longer description that goes into great detail about the content of the page. It spans several sentences to show how the component handles extended text without breaking the layout or introducing accessibility issues.',
  },
};

export const DestructiveActions: Story = {
  args: {
    badge: { label: 'Danger zone', variant: 'destructive' },
    actions: [
      { label: 'Archive', onClick: () => {}, variant: 'outline' },
      { label: 'Transfer', onClick: () => {}, variant: 'outline' },
      { label: 'Delete', onClick: () => {}, variant: 'destructive' },
    ],
  },
};
