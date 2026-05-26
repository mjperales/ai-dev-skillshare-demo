import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { PageTitleRecipeProps } from './PageTitle.types';

export const PageTitle = ({
  title,
  badge,
  description,
  actions,
  actionsLabel = 'actions',
}: PageTitleRecipeProps) => {
  return (
    <header className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        {badge && (
          <Badge variant={badge.variant}>{badge.label}</Badge>
        )}
      </div>
      <p className="text-muted-foreground">{description}</p>
      <ul aria-label={actionsLabel} className="list-none p-0 m-0 flex flex-wrap gap-2">
        {actions.map((action, index) => (
          <li key={index} className="list-none">
            <Button variant={action.variant} onClick={action.onClick}>
              {action.label}
            </Button>
          </li>
        ))}
      </ul>
    </header>
  );
};
