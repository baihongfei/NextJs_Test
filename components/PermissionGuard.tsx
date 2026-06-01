'use client';

import { ReactNode } from 'react';
import { usePermission } from '../context/PermissionContext';
import { Permission } from '../types/permission';

interface PermissionGuardProps {
  children: ReactNode;
  requiredPermission: Permission;
  fallback?: ReactNode;
  mode?: 'all' | 'any';
}

export const PermissionGuard = ({
  children,
  requiredPermission,
  fallback = null,
  mode = 'all'
}: PermissionGuardProps) => {
  const { hasPermission, hasAnyPermission } = usePermission();

  const hasAccess = mode === 'all' 
    ? hasPermission(requiredPermission)
    : hasAnyPermission([requiredPermission]);

  if (!hasAccess) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

interface PermissionButtonProps extends PermissionGuardProps {
  buttonProps?: any;
  buttonType?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

export const PermissionButton = ({
  children,
  requiredPermission,
  fallback = null,
  mode = 'all',
  buttonProps = {},
  buttonType = 'button',
  disabled = false
}: PermissionButtonProps) => {
  const { hasPermission, hasAnyPermission } = usePermission();

  const hasAccess = mode === 'all' 
    ? hasPermission(requiredPermission)
    : hasAnyPermission([requiredPermission]);

  if (!hasAccess) {
    return <>{fallback}</>;
  }

  return (
    <button type={buttonType} disabled={disabled} {...buttonProps}>
      {children}
    </button>
  );
};

interface RequireAuthProps {
  children: ReactNode;
  roles?: string[];
  permissions?: Permission[];
  fallback?: ReactNode;
}

export const RequireAuth = ({
  children,
  roles = [],
  permissions = [],
  fallback = null
}: RequireAuthProps) => {
  const { user, hasAllPermissions } = usePermission();

  if (!user) {
    return <>{fallback}</>;
  }

  if (roles.length > 0 && !roles.includes(user.role)) {
    return <>{fallback}</>;
  }

  if (permissions.length > 0 && !hasAllPermissions(permissions)) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};

export const withPermission = <P extends object>(
  WrappedComponent: React.ComponentType<P>,
  requiredPermission: Permission,
  mode: 'all' | 'any' = 'all'
) => {
  return function PermissionWrapper(props: P) {
    const { hasPermission, hasAnyPermission } = usePermission();

    const hasAccess = mode === 'all' 
      ? hasPermission(requiredPermission)
      : hasAnyPermission([requiredPermission]);

    if (!hasAccess) {
      return null;
    }

    return <WrappedComponent {...props} />;
  };
};
