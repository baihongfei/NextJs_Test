'use client';

import { useMemo } from 'react';
import { MenuItem as MenuItemType } from '../types/permission';
import { Home, User, Settings, Users, Shield, Key } from 'lucide-react';

export const MENU_CONFIG: MenuItemType[] = [
  {
    key: 'dashboard',
    label: 'dashboard',
    icon: <Home size={20} />,
    path: '/dashboard',
    permission: 'dashboard:view'
  },
  {
    key: 'profile',
    label: 'profile',
    icon: <User size={20} />,
    path: '/profile',
    permission: 'profile:view'
  },
  {
    key: 'settings',
    label: 'settings',
    icon: <Settings size={20} />,
    path: '/settings',
    permission: 'settings:view'
  },
  {
    key: 'users',
    label: 'users',
    icon: <Users size={20} />,
    path: '/users',
    permission: 'users:view'
  },
  {
    key: 'roles',
    label: 'roles',
    icon: <Shield size={20} />,
    path: '/roles',
    permission: 'roles:view'
  },
  {
    key: 'permissions',
    label: 'permissions',
    icon: <Key size={20} />,
    path: '/permissions',
    permission: 'permissions:view'
  }
];

export const useDynamicMenu = (permissions: string[]) => {
  const filteredMenus = useMemo(() => {
    return MENU_CONFIG.filter(menu => {
      if (!menu.permission) {
        return true;
      }
      return permissions.includes(menu.permission);
    });
  }, [permissions]);

  return filteredMenus;
};
