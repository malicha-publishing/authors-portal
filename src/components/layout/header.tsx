'use client';

import { cn } from '@/lib/utils/cn';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { LogOut, User, Settings, Menu, X, Bell } from 'lucide-react';
import { useSession, signOut } from '@/lib/auth/client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Link from 'next/link';

interface HeaderProps {
  variant?: 'public' | 'author' | 'admin';
  onMenuClick?: () => void;
}

export function Header({ variant = 'public', onMenuClick }: HeaderProps) {
  const { data: session } = useSession();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    router.push('/auth/login');
    router.refresh();
  };

  const navItems = variant === 'author' ? [
    { href: '/author/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { href: '/author/manuscripts', label: 'Manuscripts', icon: 'FileText' },
    { href: '/author/publishing', label: 'Publishing', icon: 'BookOpen' },
    { href: '/author/payments', label: 'Payments', icon: 'CreditCard' },
    { href: '/author/launchpad', label: 'LaunchPad', icon: 'Rocket' },
  ] : variant === 'admin' ? [
    { href: '/admin/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
    { href: '/admin/users', label: 'Users', icon: 'Users' },
    { href: '/admin/projects', label: 'Projects', icon: 'FolderKanban' },
    { href: '/admin/packages', label: 'Packages', icon: 'Package' },
    { href: '/admin/reports', label: 'Reports', icon: 'BarChart' },
  ] : [];

  if (variant === 'public') {
    return (
      <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <nav className="container mx-auto flex h-16 items-center justify-between px-4" aria-label="Main navigation">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-2 font-display font-bold text-xl text-foreground" aria-label="Malicha Publishing Home">
              <span className="text-primary">M</span>alicha
            </Link>
            
            <div className="hidden md:flex md:gap-6">
              <Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">About</Link>
              <Link href="/services" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Services</Link>
              <Link href="/pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Pricing</Link>
              <Link href="/blog" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Blog</Link>
              <Link href="/faq" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">FAQ</Link>
              <Link href="/contact" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors">Contact</Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/auth/login" className="hidden sm:block btn btn-ghost btn-sm">
              Sign In
            </Link>
            <Link href="/auth/register" className="btn btn-primary btn-sm">
              Get Started
            </Link>
            
            <button
              className="md:hidden btn btn-ghost btn-icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border bg-background px-4 py-4">
            <div className="flex flex-col gap-4">
              <Link href="/about" className="text-sm font-medium text-muted-foreground hover:text-foreground">About</Link>
              <Link href="/services" className="text-sm font-medium text-muted-foreground hover:text-foreground">Services</Link>
              <Link href="/pricing" className="text-sm font-medium text-muted-foreground hover:text-foreground">Pricing</Link>
              <Link href="/blog" className="text-sm font-medium text-muted-foreground hover:text-foreground">Blog</Link>
              <Link href="/faq" className="text-sm font-medium text-muted-foreground hover:text-foreground">FAQ</Link>
              <Link href="/contact" className="text-sm font-medium text-muted-foreground hover:text-foreground">Contact</Link>
              <div className="flex flex-col gap-2 pt-4 border-t border-border">
                <Link href="/auth/login" className="btn btn-outline btn-sm">Sign In</Link>
                <Link href="/auth/register" className="btn btn-primary btn-sm">Get Started</Link>
              </div>
            </div>
          </div>
        )}
      </header>
    );
  }

  // Authenticated header (Author/Admin)
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <nav className="container mx-auto flex h-16 items-center justify-between px-4" aria-label="Main navigation">
        <div className="flex items-center gap-6">
          <button
            className="btn btn-ghost btn-icon md:hidden"
            onClick={onMenuClick}
            aria-label="Toggle sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link href={variant === 'author' ? '/author/dashboard' : '/admin/dashboard'} className="flex items-center gap-2 font-display font-bold text-xl text-foreground">
            <span className="text-primary">M</span>alicha
            <span className="hidden sm:inline-block px-2 py-0.5 text-xs font-medium rounded-full bg-primary/10 text-primary">
              {variant === 'author' ? 'Author' : 'Admin'}
            </span>
          </Link>

          <div className="hidden md:flex md:gap-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="btn btn-ghost btn-sm gap-2 px-3"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" className="relative">
            <Bell className="h-5 w-5" />
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full bg-destructive text-[10px] font-medium text-destructive-foreground">
              3
            </span>
          </Button>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                <Avatar className="h-10 w-10">
                  <AvatarImage src={session?.user?.user_metadata?.avatar_url || ''} alt={session?.user?.user_metadata?.full_name || 'User'} />
                  <AvatarFallback className="text-sm font-medium">
                    {session?.user?.user_metadata?.full_name?.charAt(0) || 'U'}
                  </AvatarFallback>
                </Avatar>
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
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleSignOut} className="text-destructive focus:text-destructive">
                <LogOut className="h-4 w-4" />
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </nav>
    </header>
  );
}