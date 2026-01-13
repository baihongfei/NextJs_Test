import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from '../lib/auth';

// 需要登录的路由
const protectedRoutes = ['/dashboard', '/profile', '/settings'];
// 登录/注册路由
const authRoutes = ['/login', '/register'];

export function middleware(request: NextRequest) {
  const token = getToken();
  const path = request.nextUrl.pathname;

  // 已登录用户访问登录/注册页，跳转到仪表盘
  if (token && authRoutes.some(route => path.startsWith(route))) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  // 未登录用户访问受保护路由，跳转到登录页
  if (!token && protectedRoutes.some(route => path.startsWith(route))) {
    return NextResponse.redirect(new URL('/login', request.url));
  }

  return NextResponse.next();
}

// 匹配需要中间件处理的路由
export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
};