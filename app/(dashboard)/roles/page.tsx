'use client';

import { useState, useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { useAuth } from '../../../context/AuthContext';
import { PermissionButton } from '../../../components/PermissionButton';
import { Plus, Edit2, Trash2, Shield } from 'lucide-react';
import { Role, Permission, ROLE_INFO, ROLE_PERMISSIONS } from '../../../types/permission';

interface RoleInfo {
  id: string;
  name: Role;
  label: string;
  description: string;
  permissions: Permission[];
  level: number;
}

export default function RolesPage() {
  const { t } = useTranslation();
  const { permissions } = useAuth();
  const [roles, setRoles] = useState<RoleInfo[]>([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingRole, setEditingRole] = useState<RoleInfo | null>(null);

  useEffect(() => {
    fetchRoles();
  }, []);

  const fetchRoles = async () => {
    try {
      const res = await fetch('/api/roles');
      const data = await res.json();
      if (data.success) {
        setRoles(data.data);
      }
    } catch (error) {
      console.error('Failed to fetch roles:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateRole = () => {
    setEditingRole(null);
    setShowModal(true);
  };

  const handleEditRole = (role: RoleInfo) => {
    setEditingRole(role);
    setShowModal(true);
  };

  const handleDeleteRole = async (roleName: string) => {
    if (!confirm(t('deleteConfirmMessage', { type: t('roleManagement') }))) {
      return;
    }

    try {
      const res = await fetch(`/api/roles?name=${roleName}`, { method: 'DELETE' });
      const data = await res.json();
      if (data.success) {
        fetchRoles();
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert(t('error'));
    }
  };

  const handleSaveRole = async (formData: any) => {
    try {
      const url = '/api/roles';
      const method = editingRole ? 'PUT' : 'POST';
      
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(editingRole ? { name: editingRole.name, ...formData } : formData)
      });
      
      const data = await res.json();
      if (data.success) {
        setShowModal(false);
        fetchRoles();
      } else {
        alert(data.message);
      }
    } catch (error) {
      alert(t('error'));
    }
  };

  const getRoleBadgeColor = (roleName: string) => {
    const colors: Record<string, string> = {
      super_admin: 'bg-purple-100 dark:bg-purple-900/50 text-purple-800 dark:text-purple-300',
      admin: 'bg-blue-100 dark:bg-blue-900/50 text-blue-800 dark:text-blue-300',
      user: 'bg-green-100 dark:bg-green-900/50 text-green-800 dark:text-green-300',
      guest: 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300'
    };
    return colors[roleName] || 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-300';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-gray-500 dark:text-gray-400">{t('loading')}</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">{t('roleManagement')}</h1>
        <PermissionButton
          requiredPermission="roles:create"
          onClick={handleCreateRole}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800 transition-colors"
        >
          <Plus size={20} />
          {t('addRole')}
        </PermissionButton>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role) => (
          <div key={role.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 transition-colors duration-300">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${getRoleBadgeColor(role.name)}`}>
                  <Shield size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white">{role.label}</h3>
                  <span className={`text-sm ${getRoleBadgeColor(role.name)}`}>
                    {role.name}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">{role.description}</p>

            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('permissions')} ({role.permissions.length})</h4>
              <div className="flex flex-wrap gap-1">
                {role.permissions.slice(0, 5).map((perm) => (
                  <span
                    key={perm}
                    className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded transition-colors"
                  >
                    {perm}
                  </span>
                ))}
                {role.permissions.length > 5 && (
                  <span className="px-2 py-1 text-xs bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 rounded transition-colors">
                    +{role.permissions.length - 5}
                  </span>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
              <PermissionButton
                requiredPermission="roles:edit"
                onClick={() => handleEditRole(role)}
                className="text-blue-600 dark:text-blue-400 hover:text-blue-900 dark:hover:text-blue-300"
              >
                <Edit2 size={18} />
              </PermissionButton>
              <PermissionButton
                requiredPermission="roles:delete"
                onClick={() => handleDeleteRole(role.name)}
                className="text-red-600 dark:text-red-400 hover:text-red-900 dark:hover:text-red-300"
                disabled={['super_admin', 'admin'].includes(role.name)}
              >
                <Trash2 size={18} />
              </PermissionButton>
            </div>
          </div>
        ))}
      </div>

      {showModal && (
        <RoleModal
          role={editingRole}
          onClose={() => setShowModal(false)}
          onSave={handleSaveRole}
        />
      )}
    </div>
  );
}

function RoleModal({ role, onClose, onSave }: { 
  role: RoleInfo | null; 
  onClose: () => void; 
  onSave: (data: any) => void 
}) {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: role?.name || '' as Role,
    label: role?.label || '',
    description: role?.description || '',
    permissions: role?.permissions || [] as Permission[]
  });

  const allPermissions: Permission[] = [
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
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  const togglePermission = (perm: Permission) => {
    const newPermissions = formData.permissions.includes(perm)
      ? formData.permissions.filter(p => p !== perm)
      : [...formData.permissions, perm];
    setFormData({ ...formData, permissions: newPermissions });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white dark:bg-gray-800 rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-xl transition-colors">
        <h2 className="text-xl font-bold mb-4 text-gray-800 dark:text-white">{role ? t('editRole') : t('addRole')}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('roleName')}</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value as Role })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                required
                disabled={!!role}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('label')}</label>
              <input
                type="text"
                value={formData.label}
                onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">{t('description')}</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 dark:bg-gray-700 dark:text-white"
              rows={2}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">{t('permissions')}</label>
            <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto border border-gray-300 dark:border-gray-600 rounded-lg p-3 bg-gray-50 dark:bg-gray-700 transition-colors">
              {allPermissions.map((perm) => (
                <label key={perm} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.permissions.includes(perm)}
                    onChange={() => togglePermission(perm)}
                    className="rounded text-blue-600 dark:text-blue-400"
                  />
                  <span className="text-sm text-gray-700 dark:text-gray-300">{perm}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-700 dark:text-gray-300"
            >
              {t('cancel')}
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 dark:bg-blue-700 text-white rounded-lg hover:bg-blue-700 dark:hover:bg-blue-800"
            >
              {t('save')}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
