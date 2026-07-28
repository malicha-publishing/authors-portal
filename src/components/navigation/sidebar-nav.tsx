'use client';

import * as React from 'react';
import { cn } from '@/lib/utils/cn';

interface NavItemProps extends React.HTMLAttributes<HTMLDivElement> {
  asChild?: boolean;
  isActive?: boolean;
  badge?: number | string;
}

export function NavItem({ asChild = false, isActive = false, badge, children, className, ...props }: NavItemProps) {
  const Component = asChild ? React.Fragment : 'div';
  
  return (
    <Component 
      className={cn('relative', className)} 
      {...props} 
      data-active={isActive}
      data-badge={badge}
    >
      {children}
    </Component>
  );
}

export function NavMain({ children }: { children: React.ReactNode }) {
  return <nav className="space-y-1" aria-label="Main navigation">{children}</nav>;
}

export function NavSecondary({ children }: { children: React.ReactNode }) {
  return <nav className="mt-6 space-y-1 border-t border-border pt-4" aria-label="Secondary navigation">{children}</nav>;
}

export function NavGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1">
      <p className="px-3 py-1.5 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        {label}
      </p>
      {children}
    </div>
  );
}

export function NavSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="space-y-1">
      <h3 className="px-3 py-2 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
        {title}
      </h3>
      <nav className="space-y-1" aria-label={title}>
        {children}
      </nav>
    </section>
  );
}