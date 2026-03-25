import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const token = request.cookies.get('admin_session')?.value;
  const { pathname } = request.nextUrl;

  // 1. Protect Admin Dashboard
  if (pathname.startsWith('/admin/dashboard')) {
    if (!token) {
      return NextResponse.redirect(new URL('/admin', request.url));
    }
  }

  // 2. Redirect if already logged in
  if (pathname === '/admin' && token) {
    return NextResponse.redirect(new URL('/admin/dashboard', request.url));
  }

  return NextResponse.next();
}

// Optimization: Sirf admin routes par middleware run karega
export const config = {
  matcher: ['/admin/:path*'],
};