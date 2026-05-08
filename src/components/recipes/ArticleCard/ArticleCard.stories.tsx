import { ArticleCard } from './ArticleCard';

import type { Meta, StoryObj } from '@storybook/nextjs-vite';

const meta: Meta<typeof ArticleCard> = {
  title: 'Recipes/ArticleCard',
  component: ArticleCard,
  args: {
    title: 'How to make the perfect cup of coffee',
    description:
      'Discover the secrets to brewing the perfect cup of coffee with our comprehensive guide. From selecting the right beans to mastering the brewing techniques, we cover everything you need to know to elevate your coffee experience.',
    footerText: 'Published on September 15, 2024',
    buttonConfig: {
      label: 'Read more',
      // eslint-disable-next-line no-console
      onClick: () => console.log('Button clicked!'),
    },
    imageConfig: {
      alt: 'A cup of coffee',
      src: 'https://placehold.co/400',
      height: 400,
      width: 400,
    },
  },
};

export default meta;

type Story = StoryObj<typeof ArticleCard>;
export const Preview: Story = {};
