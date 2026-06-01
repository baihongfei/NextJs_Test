'use client';

import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { Key, Shield } from 'lucide-react';
import { Role, Permission, ROLE_INFO, ROLE_PERMISSIONS } from '../../../types/permission';
import { useTranslation } from 'react-i18next';

export default function PermissionsPage() {
  const { t } = useTranslation();
  const { user, permissions: userPermissions } = useAuth();
  const [selectedRole, setSelectedRole] = useState<Role>(user?.role || 'user');

  const roles = Object.values(ROLE_INFO);
  const currentPermissions = ROLE_PERMISSIONS[selectedRole];

  const allPermissions = [
    { category: 'Dashboard', permissions: ['dashboard:view'] },
    { category: 'Profile', permissions: ['profile:view', 'profile:edit'] },
    { category: 'Settings', permissions: ['settings:view', 'settings:edit'] },
    { category: 'Users', permissions: ['users:view', 'users:create', 'users:edit', 'users:delete'] },
    { category: 'Roles', permissions: ['roles:view', 'roles:create', 'roles:edit', 'roles:delete'] },
    { category: 'Permissions', permissions: ['permissions:view', 'permissions:edit'] }
  ];

  const getRoleColor = (roleName: Role) => {
    const colors: Record<Role, string> = {
      super_admin: 'bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-300 border-purple-200 dark:border-purple-700',
      admin: 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300 border-blue-200 dark:border-blue-700',
      user: 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300 border-green-200 dark:border-green-700',
      guest: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300 border-gray-200 dark:border-gray-600'
    };
    return colors[roleName];
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{t('permissionManagement')}</h1>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-colors duration-300">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2 text-gray-800 dark:text-white">
          <Key size={20} />
          {t('selectRole')}
        </h2>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {roles.map((role) => (
            <button
              key={role.name}
              onClick={() => setSelectedRole(role.name)}
              className={`px-4 py-2 rounded-lg border-2 transition-all ${
                selectedRole === role.name
                  ? getRoleColor(role.name)
                  : 'bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
              }`}
            >
              {role.label}
            </button>
          ))}
        </div>

        <div className={`p-4 rounded-lg border-2 mb-6 ${getRoleColor(selectedRole)} transition-colors`}>
          <div className="flex items-center gap-2 mb-2">
            <Shield size={20} />
            <span className="font-semibold">{t('role')}: {ROLE_INFO[selectedRole].label}</span>
          </div>
          <p className="text-sm opacity-90">{ROLE_INFO[selectedRole].description}</p>
        </div>

        <div className="space-y-4">
          {allPermissions.map((category) => (
            <div key={category.category} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 transition-colors">
              <h3 className="text-md font-semibold text-gray-800 dark:text-white mb-3">{t('category' + category.category)}</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {category.permissions.map((perm) => {
                  const hasPermission = currentPermissions.includes(perm as Permission);
                  return (
                    <div
                      key={perm}
                      className={`p-3 rounded-lg border ${
                        hasPermission
                          ? 'bg-green-50 dark:bg-green-900/30 border-green-200 dark:border-green-800 text-green-800 dark:text-green-300'
                          : 'bg-gray-50 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-400'
                      } transition-colors`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          hasPermission ? 'bg-green-500 dark:bg-green-400' : 'bg-gray-300 dark:bg-gray-600'
                        }`} />
                        <span className="text-sm font-medium">{t('perm' + perm)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-lg border border-blue-200 dark:border-blue-800 transition-colors">
          <h3 className="text-md font-semibold text-blue-800 dark:text-blue-300 mb-2">{t('summary')}</h3>
          <p className="text-sm text-blue-700 dark:text-blue-400">
            {t('totalPermissions', { current: currentPermissions.length, total: allPermissions.flatMap(c => c.permissions).length })}
          </p>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-colors duration-300">
        <h2 className="text-lg font-semibold mb-4 text-gray-800 dark:text-white">{t('yourCurrentRoleAndPermissions')}</h2>
        <div className="p-4 bg-purple-50 dark:bg-purple-900/30 rounded-lg border border-purple-200 dark:border-purple-800 mb-4 transition-colors">
          <p className="text-purple-800 dark:text-purple-300">
            <strong>{t('currentUser')}:</strong> {user?.username}
          </p>
          <p className="text-purple-800 dark:text-purple-300">
            <strong>{t('currentRole')}:</strong> {user?.role}
          </p>
          <p className="text-purple-800 dark:text-purple-300">
            <strong>{t('yourPermissions')}:</strong> {t('permCount', { count: userPermissions.length })}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {userPermissions.map((perm) => (
            <span
              key={perm}
              className="px-2 py-1 text-xs bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-300 rounded transition-colors"
            >
              {perm}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
