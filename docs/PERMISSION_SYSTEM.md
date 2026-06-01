# 权限系统使用指南

## 系统概述

这是一个完整的基于角色的权限控制系统(RBAC)，实现了：
- **动态路由**：根据用户角色动态生成可访问路由
- **动态菜单**：根据用户权限显示/隐藏菜单项
- **按钮权限**：控制按钮的显示/禁用状态

## 角色类型

系统定义了4个预定义角色：

1. **super_admin (超级管理员)**
   - 拥有所有权限
   - 可以管理用户、角色、权限

2. **admin (管理员)**
   - 拥有大部分管理权限
   - 可以管理用户和查看角色

3. **user (普通用户)**
   - 拥有基本访问权限
   - 可以访问仪表盘、个人中心、设置

4. **guest (访客)**
   - 仅可查看部分内容
   - 只能访问仪表盘和个人中心

## 测试账号

| 用户名 | 密码 | 角色 |
|--------|------|------|
| admin | 123456 | super_admin |
| manager | 123456 | admin |
| user | 123456 | user |
| guest | 123456 | guest |

## 权限列表

系统支持以下权限：

### 仪表盘权限
- `dashboard:view` - 查看仪表盘

### 个人中心权限
- `profile:view` - 查看个人中心
- `profile:edit` - 编辑个人中心

### 设置权限
- `settings:view` - 查看设置
- `settings:edit` - 编辑设置

### 用户管理权限
- `users:view` - 查看用户列表
- `users:create` - 创建用户
- `users:edit` - 编辑用户
- `users:delete` - 删除用户

### 角色管理权限
- `roles:view` - 查看角色列表
- `roles:create` - 创建角色
- `roles:edit` - 编辑角色
- `roles:delete` - 删除角色

### 权限管理权限
- `permissions:view` - 查看权限列表
- `permissions:edit` - 编辑权限

## 使用方法

### 1. 使用权限守卫组件

#### PermissionGuard - 包裹内容

```tsx
import { PermissionGuard } from '@/components/PermissionGuard';
import { PermissionButton } from '@/components/PermissionButton';

<PermissionGuard
  requiredPermission="users:create"
  fallback={<div>您没有权限</div>}
>
  <button>创建用户</button>
</PermissionGuard>
```

#### PermissionButton - 权限按钮

```tsx
import { PermissionButton } from '@/components/PermissionButton';

<PermissionButton
  requiredPermission="users:delete"
  onClick={handleDelete}
  className="text-red-600 hover:text-red-900"
>
  删除
</PermissionButton>
```

#### RequireAuth - 路由守卫

```tsx
import { RequireAuth } from '@/components/PermissionGuard';

<RequireAuth
  roles={['admin', 'super_admin']}
  permissions={['users:view', 'users:edit']}
  fallback={<div>访问被拒绝</div>
}>
  <ProtectedContent />
</RequireAuth>
```

### 2. 使用 useAuth Hook

```tsx
import { useAuth } from '@/context/AuthContext';

function MyComponent() {
  const { 
    user,           // 当前用户信息
    permissions,    // 用户权限列表
    hasPermission,  // 检查单个权限
    hasAnyPermission, // 检查多个权限（任一）
    hasAllPermissions // 检查多个权限（全部）
  } = useAuth();

  // 检查单个权限
  if (hasPermission('users:create')) {
    return <CreateUserButton />;
  }

  // 检查多个权限（任一）
  if (hasAnyPermission(['users:edit', 'users:delete'])) {
    return <ActionButtons />;
  }

  // 检查多个权限（全部）
  if (hasAllPermissions(['users:view', 'users:edit'])) {
    return <FullAccess />;
  }
}
```

### 3. 使用动态菜单

菜单会根据用户权限自动显示/隐藏：

```tsx
import { useDynamicMenu } from '@/components/DynamicMenu';

function DashboardLayout() {
  const { permissions } = useAuth();
  const dynamicMenus = useDynamicMenu(permissions);

  return (
    <nav>
      {dynamicMenus.map(menu => (
        <Link key={menu.key} href={menu.path}>
          {menu.icon}
          <span>{menu.label}</span>
        </Link>
      ))}
    </nav>
  );
}
```

### 4. 在页面中使用权限控制

#### 示例：用户管理页面

```tsx
import { useAuth } from '@/context/AuthContext';
import { PermissionButton } from '@/components/PermissionButton';

export default function UsersPage() {
  const { user } = useAuth();

  return (
    <div>
      <h1>用户管理</h1>
      
      <PermissionButton
        requiredPermission="users:create"
        onClick={handleCreate}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        添加用户
      </PermissionButton>

      <table>
        <thead>
          <tr>
            <th>用户名</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td>{u.username}</td>
              <td>
                <PermissionButton
                  requiredPermission="users:edit"
                  onClick={() => handleEdit(u)}
                >
                  编辑
                </PermissionButton>
                <PermissionButton
                  requiredPermission="users:delete"
                  onClick={() => handleDelete(u.id)}
                  disabled={u.id === user?.id}
                >
                  删除
                </PermissionButton>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
```

### 5. API权限验证

权限API会自动验证用户权限：

```bash
# 获取所有角色信息
GET /api/roles

# 获取指定角色信息
GET /api/roles?name=admin

# 获取所有用户
GET /api/users

# 创建用户
POST /api/users
{
  "username": "newuser",
  "password": "password",
  "role": "user",
  "email": "user@example.com"
}

# 更新用户
PUT /api/users
{
  "id": "1",
  "role": "admin"
}

# 删除用户
DELETE /api/users?id=1
```

### 6. Middleware路由保护

Middleware会自动验证路由权限：

- `/dashboard` 需要 `dashboard:view` 权限
- `/profile` 需要 `profile:view` 权限
- `/settings` 需要 `settings:view` 权限
- `/users` 需要 `users:view` 权限
- `/roles` 需要 `roles:view` 权限
- `/permissions` 需要 `permissions:view` 权限

## 文件结构

```
├── types/
│   └── permission.ts          # 权限类型定义
├── lib/
│   ├── auth.ts                # 认证工具
│   └── permission.ts          # 权限工具函数
├── context/
│   ├── AuthContext.tsx        # 认证上下文（已扩展权限功能）
│   └── PermissionContext.tsx  # 权限上下文
├── components/
│   ├── PermissionGuard.tsx     # 权限守卫组件
│   ├── PermissionButton.tsx   # 权限按钮组件
│   └── DynamicMenu.tsx         # 动态菜单配置
├── app/
│   ├── api/
│   │   ├── permissions/        # 权限API
│   │   ├── users/             # 用户管理API
│   │   └── roles/             # 角色管理API
│   ├── (dashboard)/
│   │   ├── users/             # 用户管理页面
│   │   ├── roles/             # 角色管理页面
│   │   ├── permissions/       # 权限管理页面
│   │   └── layout.tsx         # 仪表盘布局（已支持动态菜单）
│   └── middleware.ts          # 路由中间件（已支持权限验证）
└── i18n/
    ├── zh.json                # 中文语言包
    └── en.json                # 英文语言包
```

## 最佳实践

### 1. 权限粒度控制

建议使用细粒度权限控制，而不是粗粒度：

```tsx
// ✅ 好的做法：细粒度权限
<PermissionButton requiredPermission="users:delete" />
<PermissionButton requiredPermission="users:edit" />

// ❌ 不推荐：粗粒度权限
<PermissionButton requiredPermission="users:manage" />
```

### 2. 按钮禁用vs隐藏

根据业务场景选择合适的策略：

```tsx
// 显示禁用按钮（用户知道存在但无权限）
<PermissionButton requiredPermission="users:delete" disabled={!canDelete}>
  删除
</PermissionButton>

// 隐藏按钮（用户不知道存在）
<PermissionButton requiredPermission="users:delete" fallback={null}>
  删除
</PermissionButton>
```

### 3. 角色继承

系统不支持显式角色继承，但可以通过组合权限实现：

```tsx
// admin 角色隐式继承 user 角色的权限
const adminPermissions = [
  ...userPermissions,
  'users:view', 'users:create', 'users:edit', 'users:delete'
];
```

### 4. 安全建议

- 生产环境应使用真实的用户数据库
- 密码应加密存储
- 所有API都应进行权限验证
- 敏感操作应记录日志

## 扩展开发

### 添加新权限

1. 在 `types/permission.ts` 中添加新权限：

```tsx
export type Permission = 
  | 'dashboard:view'
  | 'profile:view'
  | 'reports:view'      // 新增
  | 'reports:export'    // 新增
  // ...其他权限
```

2. 在 `ROLE_PERMISSIONS` 中分配给角色：

```tsx
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  super_admin: [
    // ...现有权限
    'reports:view',
    'reports:export',
  ],
  admin: [
    // ...现有权限
    'reports:view',
  ],
  // ...
};
```

3. 在 `routePermissionMap` (middleware) 中添加路由映射：

```tsx
const routePermissionMap: Record<string, Permission> = {
  '/dashboard': 'dashboard:view',
  '/reports': 'reports:view',  // 新增
  // ...
};
```

### 添加新角色

1. 在 `types/permission.ts` 中添加角色：

```tsx
export type Role = 
  | 'super_admin'
  | 'admin'
  | 'user'
  | 'guest'
  | 'manager'  // 新增
  | 'editor';  // 新增
```

2. 在 `ROLE_PERMISSIONS` 中定义权限：

```tsx
export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
  // ...现有角色
  manager: ['dashboard:view', 'profile:view', 'users:view', 'reports:view'],
  editor: ['dashboard:view', 'profile:view', 'profile:edit'],
};
```

3. 在 `ROLE_INFO` 中定义角色信息：

```tsx
export const ROLE_INFO: Record<Role, RoleInfo> = {
  // ...现有角色
  manager: {
    id: 'role_5',
    name: 'manager',
    label: '经理',
    description: '拥有部分管理权限',
    permissions: ROLE_PERMISSIONS.manager,
    level: 2,
  },
  // ...
};
```

## 常见问题

### Q: 为什么我的菜单没有显示？
A: 检查用户角色是否包含该菜单所需的权限。

### Q: 为什么按钮被禁用而不是隐藏？
A: 使用 `fallback` prop 来隐藏按钮，或者同时设置 `disabled`。

### Q: 如何在后端验证权限？
A: 在API路由中获取用户信息，然后使用 `hasPermission` 函数验证。

### Q: Middleware验证失败会怎样？
A: 未登录用户会被重定向到登录页，权限不足的用户会被重定向到仪表盘。

## 技术栈

- **框架**: Next.js 16
- **状态管理**: React Context
- **样式**: Tailwind CSS
- **国际化**: i18next
- **图标**: Lucide React
