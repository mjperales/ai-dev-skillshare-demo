import * as React from 'react';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

import type { PageTitleRecipeProps } from './PageTitle.types';

export function PageTitle({ title, description, badge, actions, className }: PageTitleRecipeProps) {
  return (
    <section className={cn('flex flex-col gap-4', className)}>
      <div className="flex flex-col gap-3 rounded-4xl bg-card p-6 shadow-sm ring-1 ring-foreground/5 dark:ring-foreground/10 sm:p-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
          <div className="flex min-w-0 flex-col gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
                {title}
              </h1>
              {badge ? <Badge variant={badge.variant ?? 'secondary'}>{badge.label}</Badge> : null}
            </div>
            <p className="max-w-3xl text-sm leading-7 text-muted-foreground">{description}</p>
          </div>

          <div className="flex w-full flex-col gap-2 sm:w-auto">
            <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-end">
              {actions.map((action, index) => (
                <Button
                  key={action.label + index}
                  variant={action.variant ?? 'outline'}
                  className="w-full sm:w-auto"
                  onClick={action.onClick}
                >
                  {action.label}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
