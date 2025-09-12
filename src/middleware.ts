import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export async function middleware(req: NextRequest) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  // Check if the request is for admin routes (except login)
  const isAdminRoute = req.nextUrl.pathname.startsWith('/admin');
  const isLoginPage = req.nextUrl.pathname === '/admin/login';

  if (isAdminRoute && !isLoginPage) {
    if (!session) {
      // Redirect to login if not authenticated
      const loginUrl = new URL('/admin/login', req.url);
      loginUrl.searchParams.set('redirect', req.nextUrl.pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Optionally check for admin role
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', session.user.id)
      .single();

    if (!profile || profile.role !== 'admin') {
      // Redirect to home if not an admin
      return NextResponse.redirect(new URL('/', req.url));
    }
  }

  // Redirect from login page if already authenticated as admin
  if (isLoginPage && session) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', session.user.id)
      .single();

    if (profile?.role === 'admin') {
      const redirectUrl = req.nextUrl.searchParams.get('redirect') || '/admin';
      return NextResponse.redirect(new URL(redirectUrl, req.url));
    }
  }

  return res;
}

export const config = {
  matcher: ['/admin/:path*'],
};
