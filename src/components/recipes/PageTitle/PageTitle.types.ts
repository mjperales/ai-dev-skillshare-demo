import type { ComponentProps } from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export type PageTitleAction = {
  /** The label for the action button */
  label: string;
  /** Click handler for the action button */
  onClick: () => void;
  /** The visual variant for the action button */
  variant?: ComponentProps<typeof Button>['variant'];
};

export type PageTitleRecipeProps = {
  /** The main page title */
  title: string;
  /** The description text displayed below the heading */
  description: string;
  /** Optional badge text displayed beside the title */
  badgeText?: string;
  /** Optional badge variant when badge text is provided */
  badgeVariant?: ComponentProps<typeof Badge>['variant'];
  /** Exactly three action buttons for the page title recipe */
  actions: readonly [PageTitleAction, PageTitleAction, PageTitleAction];
  /** Accessible label for the actions list */
  actionsLabel?: string;
};
