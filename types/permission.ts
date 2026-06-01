export type Language = 'zh' | 'en';

export type Permission = 
  | 'dashboard:view'
  | 'profile:view'
  | 'profile:edit'
  | 'settings:view'
  | 'settings:edit'
  | 'users:view'
  | 'users:create'
  | 'users:edit'
  | 'users:delete'
  | 'roles:view'
  | 'roles:create'
  | 'roles:edit'
  | 'roles:delete'
  | 'permissions:view'
  | 'permissions:edit';

export type Role = 'super_admin' | 'admin' | 'user' | 'guest';

export interface RoleInfo {
  id: string;
  name: Role;
  label: string;
  description: string;
  permissions: Permission[];
  level: number;
}

export interface MenuItem {
  key: string;
  label: string;
  icon?: React.ReactNode;
  path: string;
  children?: MenuItem[];
  permission?: Permission;
}

export interface RouteConfig {
  path: string;
  name: string;
  component?: React.ComponentType;
  permission?: Permission;
  children?: RouteConfig[];
}

export interface UserWithRole {
  id: string;
  username: string;
  role: Role;
  permissions: Permission[];
}

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  super_admin: [
    'dashboard:view',
    'profile:view',
    'profile:edit',
    'settings:view',
    'settings:edit',
    'users:view',
    'users:create',
    'users:edit',
    'users:delete',
    'roles:view',
    'roles:create',
    'roles:edit',
    'roles:delete',
    'permissions:view',
    'permissions:edit',
  ],
  admin: [
    'dashboard:view',
    'profile:view',
    'profile:edit',
    'settings:view',
    'settings:edit',
    'users:view',
    'users:create',
    'users:edit',
    'users:delete',
    'roles:view',
  ],
  user: [
    'dashboard:view',
    'profile:view',
    'profile:edit',
    'settings:view',
  ],
  guest: [
    'dashboard:view',
    'profile:view',
  ],
};

export const ROLE_INFO: Record<Role, RoleInfo> = {
  super_admin: {
    id: 'role_1',
    name: 'super_admin',
    label: '超级管理员',
    description: '拥有系统所有权限',
    permissions: ROLE_PERMISSIONS.super_admin,
    level: 3,
  },
  admin: {
    id: 'role_2',
    name: 'admin',
    label: '管理员',
    description: '拥有大部分管理权限',
    permissions: ROLE_PERMISSIONS.admin,
    level: 2,
  },
  user: {
    id: 'role_3',
    name: 'user',
    label: '普通用户',
    description: '拥有基本访问权限',
    permissions: ROLE_PERMISSIONS.user,
    level: 1,
  },
  guest: {
    id: 'role_4',
    name: 'guest',
    label: '访客',
    description: '仅可查看部分内容',
    permissions: ROLE_PERMISSIONS.guest,
    level: 0,
  },
};
