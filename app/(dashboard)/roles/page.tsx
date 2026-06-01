'use client';

import { useState, useEffect } from 'react';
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
    if (!confirm('Are you sure you want to delete this role?')) {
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
      alert('Failed to delete role');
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
      alert('Failed to save role');
    }
  };

  const getRoleBadgeColor = (roleName: string) => {
    const colors: Record<string, string> = {
      super_admin: 'bg-purple-100 text-purple-800',
      admin: 'bg-blue-100 text-blue-800',
      user: 'bg-green-100 text-green-800',
      guest: 'bg-gray-100 text-gray-800'
    };
    return colors[roleName] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">Role Management</h1>
        <PermissionButton
          requiredPermission="roles:create"
          onClick={handleCreateRole}
          className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
        >
          <Plus size={20} />
          Add Role
        </PermissionButton>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {roles.map((role) => (
          <div key={role.id} className="bg-white rounded-lg shadow p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${getRoleBadgeColor(role.name)}`}>
                  <Shield size={24} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-900">{role.label}</h3>
                  <span className={`text-sm ${getRoleBadgeColor(role.name)}`}>
                    {role.name}
                  </span>
                </div>
              </div>
            </div>

            <p className="text-gray-600 text-sm mb-4">{role.description}</p>

            <div className="mb-4">
              <h4 className="text-sm font-medium text-gray-700 mb-2">Permissions ({role.permissions.length})</h4>
              <div className="flex flex-wrap gap-1">
                {role.permissions.slice(0, 5).map((perm) => (
                  <span
                    key={perm}
                    className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded"
                  >
                    {perm}
                  </span>
                ))}
                {role.permissions.length > 5 && (
                  <span className="px-2 py-1 text-xs bg-gray-100 text-gray-600 rounded">
                    +{role.permissions.length - 5} more
                  </span>
                )}
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-4 border-t">
              <PermissionButton
                requiredPermission="roles:edit"
                onClick={() => handleEditRole(role)}
                className="text-blue-600 hover:text-blue-900"
              >
                <Edit2 size={18} />
              </PermissionButton>
              <PermissionButton
                requiredPermission="roles:delete"
                onClick={() => handleDeleteRole(role.name)}
                className="text-red-600 hover:text-red-900"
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
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <h2 className="text-xl font-bold mb-4">{role ? 'Edit Role' : 'Create Role'}</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Role Name</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value as Role })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
                disabled={!!role}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Label</label>
              <input
                type="text"
                value={formData.label}
                onChange={(e) => setFormData({ ...formData, label: e.target.value })}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500"
              rows={2}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Permissions</label>
            <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto border border-gray-300 rounded-lg p-3">
              {allPermissions.map((perm) => (
                <label key={perm} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.permissions.includes(perm)}
                    onChange={() => togglePermission(perm)}
                    className="rounded text-blue-600"
                  />
                  <span className="text-sm text-gray-700">{perm}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
