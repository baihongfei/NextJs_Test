import { NextResponse } from 'next/server';
import { Role, Permission, ROLE_PERMISSIONS, ROLE_INFO } from '../../../types/permission';

let users = [
  { id: '1', username: 'admin', password: '123456', role: 'super_admin' as Role, email: 'admin@example.com', status: 'active' },
  { id: '2', username: 'manager', password: '123456', role: 'admin' as Role, email: 'manager@example.com', status: 'active' },
  { id: '3', username: 'user', password: '123456', role: 'user' as Role, email: 'user@example.com', status: 'active' },
  { id: '4', username: 'guest', password: '123456', role: 'guest' as Role, email: 'guest@example.com', status: 'active' },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const role = searchParams.get('role') as Role;
  const search = searchParams.get('search');
  
  let filteredUsers = [...users];

  if (role) {
    filteredUsers = filteredUsers.filter(u => u.role === role);
  }

  if (search) {
    filteredUsers = filteredUsers.filter(u => 
      u.username.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
    );
  }

  const usersWithPermissions = filteredUsers.map(user => ({
    ...user,
    permissions: ROLE_PERMISSIONS[user.role],
    roleInfo: ROLE_INFO[user.role]
  }));

  return NextResponse.json({
    success: true,
    data: usersWithPermissions,
    total: usersWithPermissions.length
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { username, password, role, email } = body;

    if (users.find(u => u.username === username)) {
      return NextResponse.json({
        success: false,
        message: 'Username already exists'
      }, { status: 400 });
    }

    const newUser = {
      id: `user_${Date.now()}`,
      username,
      password,
      role: role as Role,
      email,
      status: 'active'
    };

    users.push(newUser);

    return NextResponse.json({
      success: true,
      message: 'User created successfully',
      user: {
        ...newUser,
        permissions: ROLE_PERMISSIONS[role as Role],
        roleInfo: ROLE_INFO[role as Role]
      }
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'Server error'
    }, { status: 500 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const { id, ...updates } = body;

    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex === -1) {
      return NextResponse.json({
        success: false,
        message: 'User not found'
      }, { status: 404 });
    }

    users[userIndex] = { ...users[userIndex], ...updates };

    return NextResponse.json({
      success: true,
      message: 'User updated successfully',
      user: {
        ...users[userIndex],
        permissions: ROLE_PERMISSIONS[users[userIndex].role],
        roleInfo: ROLE_INFO[users[userIndex].role]
      }
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'Server error'
    }, { status: 500 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    const userIndex = users.findIndex(u => u.id === id);
    if (userIndex === -1) {
      return NextResponse.json({
        success: false,
        message: 'User not found'
      }, { status: 404 });
    }

    users.splice(userIndex, 1);

    return NextResponse.json({
      success: true,
      message: 'User deleted successfully'
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'Server error'
    }, { status: 500 });
  }
}
