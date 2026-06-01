import { Permission, Role, ROLE_PERMISSIONS, MenuItem } from '../types/permission';

export const hasPermission = (
  userPermissions: Permission[],
  requiredPermission: Permission
): boolean => {
  return userPermissions.includes(requiredPermission);
};

export const hasAnyPermission = (
  userPermissions: Permission[],
  requiredPermissions: Permission[]
): boolean => {
  return requiredPermissions.some(permission => 
    userPermissions.includes(permission)
  );
};

export const hasAllPermissions = (
  userPermissions: Permission[],
  requiredPermissions: Permission[]
): boolean => {
  return requiredPermissions.every(permission => 
    userPermissions.includes(permission)
  );
};

export const getRolePermissions = (role: Role): Permission[] => {
  return ROLE_PERMISSIONS[role] || [];
};

export const filterMenusByPermissions = (
  menuItems: MenuItem[],
  userPermissions: Permission[]
): MenuItem[] => {
  return menuItems.filter(menu => {
    if (menu.permission) {
      return hasPermission(userPermissions, menu.permission);
    }
    if (menu.children && menu.children.length > 0) {
      const filteredChildren = filterMenusByPermissions(menu.children, userPermissions);
      if (filteredChildren.length > 0) {
        return true;
      }
    }
    return true;
  }).map(menu => {
    if (menu.children && menu.children.length > 0) {
      return {
        ...menu,
        children: filterMenusByPermissions(menu.children, userPermissions)
      };
    }
    return menu;
  });
};

export const isRouteAllowed = (
  path: string,
  userPermissions: Permission[]
): boolean => {
  const routePermissionMap: Record<string, Permission> = {
    '/dashboard': 'dashboard:view',
    '/profile': 'profile:view',
    '/settings': 'settings:view',
    '/users': 'users:view',
    '/roles': 'roles:view',
    '/permissions': 'permissions:view',
  };

  const requiredPermission = routePermissionMap[path];
  if (!requiredPermission) {
    return true;
  }

  return hasPermission(userPermissions, requiredPermission);
};

export const getMenuIcon = (key: string): React.ReactNode => {
  const icons: Record<string, React.ReactNode> = {};
  return icons[key] || null;
};

export const formatPermission = (permission: Permission): string => {
  const [resource, action] = permission.split(':');
  return `${resource.toUpperCase()}:${action.toUpperCase()}`;
};

export const parsePermission = (permissionString: string): { resource: string; action: string } => {
  const [resource, action] = permissionString.split(':');
  return { resource, action };
};
