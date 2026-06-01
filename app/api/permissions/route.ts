import { NextResponse } from 'next/server';
import { Role, Permission, ROLE_PERMISSIONS, ROLE_INFO } from '../../../types/permission';

const users = [
  { id: '1', username: 'admin', password: '123456', role: 'super_admin' as Role },
  { id: '2', username: 'manager', password: '123456', role: 'admin' as Role },
  { id: '3', username: 'user', password: '123456', role: 'user' as Role },
  { id: '4', username: 'guest', password: '123456', role: 'guest' as Role },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const role = searchParams.get('role') as Role;

  if (role) {
    const roleInfo = ROLE_INFO[role];
    if (!roleInfo) {
      return NextResponse.json({
        success: false,
        message: 'Role not found'
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: roleInfo
    });
  }

  return NextResponse.json({
    success: true,
    data: ROLE_INFO
  });
}

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
      const permissions = ROLE_PERMISSIONS[user.role];
      
      return NextResponse.json({
        success: true,
        message: 'Login successful',
        user: {
          id: user.id,
          username: user.username,
          role: user.role,
        },
        permissions: permissions,
        token: `token_${user.id}_${Date.now()}`
      });
    } else {
      return NextResponse.json({
        success: false,
        message: 'Invalid credentials'
      }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'Server error'
    }, { status: 500 });
  }
}
