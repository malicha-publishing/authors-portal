'use client';

import * as React from 'react';
import { Slot } from '@radix-ui/react-slot';
import { ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils/cn';

function Breadcrumb({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return <nav className={cn('flex items-center space-x-2 text-sm', className)} {...props} aria-label="Breadcrumb" />;
}
Breadcrumb.displayName = 'Breadcrumb';

function BreadcrumbList({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return <ol className={cn('flex items-center space-x-2', className)} {...props} />;
}
BreadcrumbList.displayName = 'BreadcrumbList';

function BreadcrumbItem({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return <li className={cn('inline-flex items-center', className)} {...props} />;
}
BreadcrumbItem.displayName = 'BreadcrumbItem';

function BreadcrumbLink({ asChild, className, ...props }: React.AnchorHTMLAttributes<HTMLAnchorElement> & { asChild?: boolean }) {
  const Comp = asChild ? Slot : 'a';
  return (
    <Comp
      className={cn('transition-colors hover:text-foreground', className)}
      {...props}
    />
  );
}
BreadcrumbLink.displayName = 'BreadcrumbLink';

function BreadcrumbPage({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <span
      className={cn('font-normal text-foreground', className)}
      {...props}
    />
  );
}
BreadcrumbPage.displayName = 'BreadcrumbPage';

function BreadcrumbSeparator({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  return (
    <span
      role="presentation"
      aria-hidden="true"
      className={cn('[&>svg]:h-3.5 [&>svg]:w-3.5 text-muted-foreground', className)}
      {...props}
    >
      <ChevronRight />
    </span>
  );
}
BreadcrumbSeparator.displayName = 'BreadcrumbSeparator';

export { Breadcrumb, BreadcrumbList, BreadcrumbItem, BreadcrumbLink, BreadcrumbPage, BreadcrumbSeparator };