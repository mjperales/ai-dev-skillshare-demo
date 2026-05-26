import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

import type { PageTitleRecipeProps } from './PageTitle.types';

export const PageTitle = ({
  title,
  description,
  badgeText,
  badgeVariant = 'default',
  actions,
  actionsLabel = 'page actions',
}: PageTitleRecipeProps) => {
  return (
    <header className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-3xl font-semibold tracking-tight text-foreground">{title}</h1>
        {badgeText ? <Badge variant={badgeVariant}>{badgeText}</Badge> : null}
      </div>

      <p className="max-w-2xl text-sm leading-6 text-muted-foreground">{description}</p>

      <ul aria-label={actionsLabel} className="list-none m-0 flex flex-wrap gap-2 p-0">
        {actions.map((action, index) => (
          <li key={`${action.label}-${index}`} className="list-none">
            <Button variant={action.variant ?? 'default'} onClick={action.onClick}>
              {action.label}
            </Button>
          </li>
        ))}
      </ul>
    </header>
  );
};
