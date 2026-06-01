'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { Permission, Role, ROLE_PERMISSIONS } from '../types/permission';
import { getUserInfo, setUserInfo } from '../lib/auth';

interface User {
  id: string;
  username: string;
  role: Role;
}

interface PermissionContextType {
  user: User | null;
  permissions: Permission[];
  loading: boolean;
  hasPermission: (permission: Permission) => boolean;
  hasAnyPermission: (permissions: Permission[]) => boolean;
  hasAllPermissions: (permissions: Permission[]) => boolean;
  refreshPermissions: () => void;
}

const PermissionContext = createContext<PermissionContextType | undefined>(undefined);

export const PermissionProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [permissions, setPermissions] = useState<Permission[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUserPermissions = () => {
      const userInfo = getUserInfo();
      if (userInfo && userInfo.role) {
        setUser(userInfo);
        const userPermissions = ROLE_PERMISSIONS[userInfo.role as Role] || [];
        setPermissions(userPermissions);
      }
      setLoading(false);
    };

    loadUserPermissions();
  }, []);

  const hasPermission = (permission: Permission): boolean => {
    return permissions.includes(permission);
  };

  const hasAnyPermission = (perms: Permission[]): boolean => {
    return perms.some(perm => permissions.includes(perm));
  };

  const hasAllPermissions = (perms: Permission[]): boolean => {
    return perms.every(perm => permissions.includes(perm));
  };

  const refreshPermissions = () => {
    const userInfo = getUserInfo();
    if (userInfo && userInfo.role) {
      setUser(userInfo);
      const userPermissions = ROLE_PERMISSIONS[userInfo.role as Role] || [];
      setPermissions(userPermissions);
    }
  };

  return (
    <PermissionContext.Provider
      value={{
        user,
        permissions,
        loading,
        hasPermission,
        hasAnyPermission,
        hasAllPermissions,
        refreshPermissions
      }}
    >
      {children}
    </PermissionContext.Provider>
  );
};

export const usePermission = () => {
  const context = useContext(PermissionContext);
  if (!context) {
    throw new Error('usePermission must be used within a PermissionProvider');
  }
  return context;
};
