'use client';

import { ReactNode, ButtonHTMLAttributes } from 'react';
import { useAuth } from '../context/AuthContext';
import { Permission } from '../types/permission';

interface PermissionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  requiredPermission: Permission;
  mode?: 'all' | 'any';
  fallback?: ReactNode;
  children: ReactNode;
}

export const PermissionButton = ({
  requiredPermission,
  mode = 'all',
  fallback = null,
  children,
  disabled,
  className = '',
  ...props
}: PermissionButtonProps) => {
  const { hasPermission, hasAnyPermission } = useAuth();

  const hasAccess = mode === 'all' 
    ? hasPermission(requiredPermission)
    : hasAnyPermission([requiredPermission]);

  if (!hasAccess) {
    return <>{fallback}</>;
  }

  return (
    <button
      disabled={disabled}
      className={className}
      {...props}
    >
      {children}
    </button>
  );
};

interface PermissionLinkProps {
  href: string;
  requiredPermission: Permission;
  fallback?: ReactNode;
  children: ReactNode;
  className?: string;
}

export const PermissionLink = ({
  href,
  requiredPermission,
  fallback = null,
  children,
  className = ''
}: PermissionLinkProps) => {
  const { hasPermission } = useAuth();

  const hasAccess = hasPermission(requiredPermission);

  if (!hasAccess) {
    return <>{fallback}</>;
  }

  return (
    <a href={href} className={className}>
      {children}
    </a>
  );
};

interface PermissionContainerProps {
  requiredPermission: Permission;
  requiredPermissions?: Permission[];
  mode?: 'all' | 'any';
  fallback?: ReactNode;
  children: ReactNode;
}

export const PermissionContainer = ({
  requiredPermission,
  requiredPermissions = [],
  mode = 'all',
  fallback = null,
  children
}: PermissionContainerProps) => {
  const { hasPermission, hasAnyPermission, hasAllPermissions } = useAuth();

  const permissionsToCheck = requiredPermissions.length > 0 
    ? requiredPermissions 
    : [requiredPermission];

  const hasAccess = mode === 'all' 
    ? hasAllPermissions(permissionsToCheck)
    : hasAnyPermission(permissionsToCheck);

  if (!hasAccess) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

export const usePermissionButton = () => {
  const { hasPermission, hasAnyPermission, hasAllPermissions } = useAuth();

  return {
    hasPermission,
    hasAnyPermission,
    hasAllPermissions
  };
};
