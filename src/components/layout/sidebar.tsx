'use client';

import * as React from 'react';
import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { NavItem, NavMain } from '@/components/navigation/sidebar-nav';
import { 
  ChevronLeft, 
  ChevronRight, 
  LogOut, 
  User, 
  Settings, 
  Menu, 
  X, 
  Bell, 
  LayoutDashboard, 
  FileText, 
  BookOpen, 
  CreditCard, 
  Rocket,
  Users, 
  FolderKanban, 
  Package, 
  BarChart, 
  Settings as SettingsIcon,
  HelpCircle 
} from 'lucide-react';
import { useSession, signOut } from '@/hooks/auth/use-auth';
import { useRouter, usePathname } from 'next/navigation';
import Link from 'next/link';

interface SidebarProps {
  variant: 'author' | 'admin';
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  className?: string;
}

const authorNavItems = [
  { href: '/author/dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
  { href: '/author/manuscripts', label: 'Manuscripts', icon: FileText, badge: null },
  { href: '/author/publishing', label: 'Publishing', icon: BookOpen, badge: null },
  { href: '/author/payments', label: 'Payments', icon: CreditCard, badge: null },
  { href: '/author/documents', label: 'Documents', icon: FileText, badge: null },
  { href: '/author/messages', label: 'Messages', icon: Bell, badge: 3 },
  { href: '/author/notifications', label: 'Notifications', icon: Bell, badge: null },
  { href: '/author/launchpad', label: 'LaunchPad', icon: Rocket, badge: null },
  { href: '/author/settings', label: 'Settings', icon: Settings, badge: null },
];

const adminNavItems = [
  { href: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard, badge: null },
  { href: '/admin/users', label: 'Users', icon: Users, badge: null },
  { href: '/admin/projects', label: 'Projects', icon: FolderKanban, badge: null },
  { href: '/admin/workflow', label: 'Workflow', icon: SettingsIcon, badge: null },
  { href: '/admin/packages', label: 'Packages', icon: Package, badge: null },
  { href: '/admin/payments', label: 'Payments', icon: CreditCard, badge: null },
  { href: '/admin/reports', label: 'Reports', icon: BarChart, badge: null },
  { href: '/admin/notifications', label: 'Notifications', icon: Bell, badge: null },
  { href: '/admin/settings', label: 'Settings', icon: Settings, badge: null },
];

export function Sidebar({ variant, collapsed = false, onToggleCollapse, className }: SidebarProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const navItems = variant === 'author' ? authorNavItems : adminNavItems;

  const handleSignOut = async () => {
    await signOut();
    router.push('/auth/login');
    router.refresh();
  };

  if (collapsed) {
    return (
      <aside
        className={cn(
          'fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-16 border-r border-border bg-background transition-all duration-200',
          className
        )}
        aria-label="Collapsed sidebar"
      >
        <nav className="flex h-full flex-col px-2 py-4" aria-label="Main navigation">
          <Link
            href={variant === 'author' ? '/author/dashboard' : '/admin/dashboard'}
            className="flex h-10 items-center justify-center rounded-lg text-foreground/60 hover:bg-accent hover:text-foreground transition-colors"
            aria-label="Dashboard"
          >
            <LayoutDashboard className="h-5 w-5" />
          </Link>
          
          <div className="flex-1 flex flex-col gap-1 overflow-y-auto px-1 py-4">
            {navItems.map((item) => {
              const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'flex h-10 items-center justify-center rounded-lg transition-colors',
                    isActive
                      ? 'bg-primary text-primary-foreground'
                      : 'text-foreground/60 hover:bg-accent hover:text-foreground'
                  )}
                  aria-current={isActive ? 'page' : undefined}
                  aria-label={item.label}
                >
                  <item.icon className="h-5 w-5" />
                  {item.badge && (
                    <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground">
                      {item.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            className="mx-auto"
            onClick={onToggleCollapse}
            aria-label="Expand sidebar"
          >
            <ChevronRight className="h-5 w-5" />
          </Button>
        </nav>
      </aside>
    );
  }

  return (
    <>
      {mobileOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setMobileOpen(false)}
          aria-hidden="true"
        />
      )}
      
      <aside
        className={cn(
          'fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] w-64 border-r border-border bg-background transition-all duration-200 lg:translate-x-0',
          mobileOpen && 'translate-x-0',
          !mobileOpen && 'lg:translate-x-0',
          className
        )}
        aria-label="Sidebar"
      >
        <div className="flex h-full flex-col">
          <nav className="flex-1 flex-col overflow-y-auto px-3 py-4" aria-label="Main navigation">
            <div className="flex items-center gap-3 px-2 py-2">
              <Link
                href={variant === 'author' ? '/author/dashboard' : '/admin/dashboard'}
                className="flex items-center gap-2 font-display font-bold text-xl text-foreground"
              >
                <span className="text-primary">M</span>alicha
                <span className="px-2 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary">
                  {variant === 'author' ? 'Author' : 'Admin'}
                </span>
              </Link>
              <Button
                variant="ghost"
                size="icon"
                className="ml-auto lg:hidden"
                onClick={() => setMobileOpen(false)}
                aria-label="Close sidebar"
              >
                <X className="h-5 w-5" />
              </Button>
            </div>

            <NavMain>
              {navItems.map((item) => {
                const isActive = pathname === item.href || pathname.startsWith(item.href + '/');
                return (
                  <NavItem key={item.href} isActive={isActive} badge={item.badge}>
                    <Link
                      href={item.href}
                      className={cn(
                        'flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-all',
                        isActive
                          ? 'bg-primary text-primary-foreground shadow-sm'
                          : 'text-foreground/70 hover:bg-accent hover:text-foreground'
                      )}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <item.icon className="h-5 w-5 shrink-0" />
                      <span className="truncate">{item.label}</span>
                      {item.badge && (
                        <span className="ml-auto flex h-5 min-w-5 items-center justify-center rounded-full bg-destructive px-1.5 text-[10px] font-medium text-destructive-foreground">
                          {item.badge}
                        </span>
                      )}
                    </Link>
                  </NavItem>
                );
              })}
            </NavMain>

            <div className="mt-6 border-t border-border pt-4">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" className="w-full justify-start gap-3" aria-label="User menu">
                    <Avatar className="h-8 w-8">
                      <AvatarImage 
                        src={session?.user?.user_metadata?.avatar_url || ''} 
                        alt={session?.user?.user_metadata?.full_name || 'User'} 
                      />
                      <AvatarFallback className="text-sm font-medium">
                        {session?.user?.user_metadata?.full_name?.charAt(0) || 'U'}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1 text-left truncate">
                      <p className="font-medium truncate">
                        {session?.user?.user_metadata?.full_name || 'User'}
                      </p>
                      <p className="text-xs text-muted-foreground truncate">
                        {session?.user?.email}
                      </p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="w-56" align="end" forceMount>
                  <DropdownMenuLabel className="font-normal">
                    <div className="flex flex-col space-y-1">
                      <p className="font-medium">{session?.user?.user_metadata?.full_name || 'User'}</p>
                      <p className="text-xs text-muted-foreground">{session?.user?.email}</p>
                    </div>
                  </DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild>
                    <Link href={variant === 'author' ? '/author/settings' : '/admin/settings'} className="flex w-full items-center gap-2">
                      <User className="h-4 w-4" />
                      Profile
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href={variant === 'author' ? '/author/settings' : '/admin/settings'} className="flex w-full items-center gap-2">
                      <Settings className="h-4 w-4" />
                      Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild>
                    <Link href="/help" className="flex w-full items-center gap-2">
                      <HelpCircle className="h-4 w-4" />
                      Help & Support
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive">
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </nav>

          <Button
            variant="ghost"
            size="icon"
            className="mx-3 mb-4 lg:hidden"
            onClick={onToggleCollapse}
            aria-label="Collapse sidebar"
          >
            <ChevronLeft className="h-5 w-5" />
          </Button>
        </div>
      </aside>
    </>
  );
}