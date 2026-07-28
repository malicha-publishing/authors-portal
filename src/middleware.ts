import { createServerClient } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';
import { getRoleHierarchy, canAccessAdminPanel, type Role } from '@/lib/auth/permissions';

const PUBLIC_ROUTES = [
  '/',
  '/about',
  '/services',
  '/pricing',
  '/faq',
  '/contact',
  '/blog',
  '/blog/',
  '/auth/login',
  '/auth/register',
  '/auth/forgot-password',
  '/auth/reset-password',
  '/auth/verify-email',
  '/auth/callback',
];

const AUTH_ROUTES = [
  '/auth/login',
  '/auth/register',
  '/auth/forgot-password',
  '/auth/reset-password',
];

const AUTHOR_ROUTES = [
  '/author',
];

const ADMIN_ROUTES = [
  '/admin',
];

const RATE_LIMIT_ROUTES = [
  '/auth/login',
  '/auth/register',
  '/auth/forgot-password',
  '/api/webhooks/',
];

function isPublicRoute(pathname: string): boolean {
  return PUBLIC_ROUTES.some(route => 
    pathname === route || pathname.startsWith(route + '/')
  );
}

function isAuthRoute(pathname: string): boolean {
  return AUTH_ROUTES.some(route => 
    pathname === route || pathname.startsWith(route + '/')
  );
}

function isAuthorRoute(pathname: string): boolean {
  return AUTHOR_ROUTES.some(route => 
    pathname === route || pathname.startsWith(route + '/')
  );
}

function isAdminRoute(pathname: string): boolean {
  return ADMIN_ROUTES.some(route => 
    pathname === route || pathname.startsWith(route + '/')
  );
}

function isRateLimitedRoute(pathname: string): boolean {
  return RATE_LIMIT_ROUTES.some(route => 
    pathname === route || pathname.startsWith(route)
  );
}

async function getUserRole(supabase: Awaited<ReturnType<typeof createServerClient>>): Promise<Role | null> {
  const { data: { user } } = await supabase.auth.getUser();
  
  if (!user) return null;
  
  const { data: userRole } = await supabase
    .from('user_roles')
    .select('role:roles(name)')
    .eq('user_id', user.id)
    .single();
  
  return (userRole?.role?.name as Role) || 'author';
}

export async function middleware(request: NextRequest) {
  const response = NextResponse.next();
  
  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(cookiesToSet) {
          cookiesToSet.forEach(({ name, value, options }) => {
            request.cookies.set(name, value);
            response.cookies.set(name, value, options);
          });
        },
      },
    }
  );

  const { data: { session } } = await supabase.auth.getSession();
  const pathname = request.nextUrl.pathname;

  // Rate limiting check (would use Upstash Redis in production)
  if (isRateLimitedRoute(pathname)) {
    // In production, implement actual rate limiting with Upstash Redis
    // const limited = await checkRateLimit(request.ip);
    // if (limited) {
    //   return new NextResponse('Rate limited', { status: 429 });
    // }
  }

  // Public routes - allow access
  if (isPublicRoute(pathname)) {
    return response;
  }

  // Auth routes - redirect if already authenticated
  if (isAuthRoute(pathname) && session) {
    const role = await getUserRole(supabase);
    const redirectPath = role && canAccessAdminPanel(role) ? '/admin/dashboard' : '/author/dashboard';
    return NextResponse.redirect(new URL(redirectPath, request.url));
  }

  // Protected author routes
  if (isAuthorRoute(pathname)) {
    if (!session) {
      const redirectUrl = new URL('/auth/login', request.url);
      redirectUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(redirectUrl);
    }
    
    const role = await getUserRole(supabase);
    if (role && canAccessAdminPanel(role) && !['author'].includes(role)) {
      // Staff accessing author portal - allow but could redirect to admin
    }
    return response;
  }

  // Protected admin routes
  if (isAdminRoute(pathname)) {
    if (!session) {
      const redirectUrl = new URL('/auth/login', request.url);
      redirectUrl.searchParams.set('redirect', pathname);
      return NextResponse.redirect(redirectUrl);
    }
    
    const role = await getUserRole(supabase);
    if (!role || !canAccessAdminPanel(role)) {
      return NextResponse.redirect(new URL('/unauthorized', request.url));
    }
    
    return response;
  }

  // API routes - let them handle their own auth
  if (pathname.startsWith('/api/')) {
    return response;
  }

  // Default - allow
  return response;
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!_next/static|_next/image|favicon.ico|public/).*)',
  ],
};