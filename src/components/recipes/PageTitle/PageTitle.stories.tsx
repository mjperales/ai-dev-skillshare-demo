import { PageTitle } from './PageTitle';

import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<typeof PageTitle> = {
  title: 'Recipes/PageTitle',
  component: PageTitle,
  args: {
    title: 'Recipe builder for modern interfaces',
    description:
      'Create reusable page headings with an optional badge, descriptive text, and a row of action buttons that remain accessible and responsive across screen sizes.',
    badge: {
      label: 'Draft',
      variant: 'secondary',
    },
    actions: [
      {
        label: 'Save',
        variant: 'default',
        onClick: () => console.log('Save clicked'),
      },
      {
        label: 'Preview',
        variant: 'outline',
        onClick: () => console.log('Preview clicked'),
      },
      {
        label: 'Share',
        variant: 'ghost',
        onClick: () => console.log('Share clicked'),
      },
    ],
  },
};

export default meta;

type Story = StoryObj<typeof PageTitle>;
export const Default: Story = {};
