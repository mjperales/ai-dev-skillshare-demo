import type { VariantProps } from 'class-variance-authority';
import { buttonVariants } from '@/components/ui/button';
import { badgeVariants } from '@/components/ui/badge';

export type PageTitleAction = {
  label: string;
  onClick: () => void;
  variant?: VariantProps<typeof buttonVariants>['variant'];
};

export type PageTitleBadge = {
  label: string;
  variant?: VariantProps<typeof badgeVariants>['variant'];
};

export type PageTitleRecipeProps = {
  title: string;
  description: string;
  badge?: PageTitleBadge;
  actions: [PageTitleAction, PageTitleAction, PageTitleAction];
  className?: string;
};
