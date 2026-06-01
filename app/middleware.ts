import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { getToken } from '../lib/auth';
import { ROLE_PERMISSIONS, Role, Permission } from '../types/permission';

const authRoutes = ['/login', '/register'];

const routePermissionMap: Record<string, Permission> = {
  '/dashboard': 'dashboard:view',
  '/profile': 'profile:view',
  '/settings': 'settings:view',
  '/users': 'users:view',
  '/roles': 'roles:view',
  '/permissions': 'permissions:view',
};

export function middleware(request: NextRequest) {
  const token = getToken();
  const path = request.nextUrl.pathname;

  if (token && authRoutes.some(route => path.startsWith(route))) {
    return NextResponse.redirect(new URL('/dashboard', request.url));
  }

  if (!token) {
    const isProtectedRoute = Object.keys(routePermissionMap).some(route => 
      path.startsWith(route)
    );
    
    if (isProtectedRoute) {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  if (token && path !== '/login' && path !== '/register') {
    const userInfo = getUserInfoFromToken(token);
    if (userInfo) {
      const requiredPermission = routePermissionMap[path];
      if (requiredPermission) {
        const userPermissions = ROLE_PERMISSIONS[userInfo.role as Role] || [];
        if (!userPermissions.includes(requiredPermission)) {
          return NextResponse.redirect(new URL('/dashboard', request.url));
        }
      }
    }
  }

  return NextResponse.next();
}

function getUserInfoFromToken(token: string): any {
  try {
    const userStr = typeof window !== 'undefined' 
      ? localStorage.getItem('admin_user') || sessionStorage.getItem('admin_user')
      : null;
    return userStr ? JSON.parse(userStr) : null;
  } catch {
    return null;
  }
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|favicon.ico).*)']
};
