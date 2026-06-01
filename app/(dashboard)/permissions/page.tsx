'use client';

import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { Key, Shield } from 'lucide-react';
import { Role, Permission, ROLE_INFO, ROLE_PERMISSIONS } from '../../../types/permission';

export default function PermissionsPage() {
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
      super_admin: 'bg-purple-100 text-purple-800 border-purple-200',
      admin: 'bg-blue-100 text-blue-800 border-blue-200',
      user: 'bg-green-100 text-green-800 border-green-200',
      guest: 'bg-gray-100 text-gray-800 border-gray-200'
    };
    return colors[roleName];
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Permission Management</h1>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
          <Key size={20} />
          Select Role to View Permissions
        </h2>
        
        <div className="flex flex-wrap gap-2 mb-6">
          {roles.map((role) => (
            <button
              key={role.name}
              onClick={() => setSelectedRole(role.name)}
              className={`px-4 py-2 rounded-lg border-2 transition-all ${
                selectedRole === role.name
                  ? getRoleColor(role.name)
                  : 'bg-gray-50 text-gray-600 border-gray-200 hover:border-gray-300'
              }`}
            >
              {role.label}
            </button>
          ))}
        </div>

        <div className={`p-4 rounded-lg border-2 mb-6 ${getRoleColor(selectedRole)}`}>
          <div className="flex items-center gap-2 mb-2">
            <Shield size={20} />
            <span className="font-semibold">Role: {ROLE_INFO[selectedRole].label}</span>
          </div>
          <p className="text-sm opacity-90">{ROLE_INFO[selectedRole].description}</p>
        </div>

        <div className="space-y-4">
          {allPermissions.map((category) => (
            <div key={category.category} className="border border-gray-200 rounded-lg p-4">
              <h3 className="text-md font-semibold text-gray-800 mb-3">{category.category}</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {category.permissions.map((perm) => {
                  const hasPermission = currentPermissions.includes(perm as Permission);
                  return (
                    <div
                      key={perm}
                      className={`p-3 rounded-lg border ${
                        hasPermission
                          ? 'bg-green-50 border-green-200 text-green-800'
                          : 'bg-gray-50 border-gray-200 text-gray-500'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <div className={`w-2 h-2 rounded-full ${
                          hasPermission ? 'bg-green-500' : 'bg-gray-300'
                        }`} />
                        <span className="text-sm font-medium">{perm}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
          <h3 className="text-md font-semibold text-blue-800 mb-2">Summary</h3>
          <p className="text-sm text-blue-700">
            Role <strong>{ROLE_INFO[selectedRole].label}</strong> has{' '}
            <strong>{currentPermissions.length}</strong> permissions out of{' '}
            <strong>{allPermissions.flatMap(c => c.permissions).length}</strong> total permissions.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Your Current Role & Permissions</h2>
        <div className="p-4 bg-purple-50 rounded-lg border border-purple-200 mb-4">
          <p className="text-purple-800">
            <strong>Current User:</strong> {user?.username}
          </p>
          <p className="text-purple-800">
            <strong>Current Role:</strong> {user?.role}
          </p>
          <p className="text-purple-800">
            <strong>Your Permissions:</strong> {userPermissions.length} permissions
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {userPermissions.map((perm) => (
            <span
              key={perm}
              className="px-2 py-1 text-xs bg-purple-100 text-purple-800 rounded"
            >
              {perm}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
