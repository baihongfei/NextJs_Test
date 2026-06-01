import { NextResponse } from 'next/server';
import { ROLE_INFO, Role, Permission } from '../../../types/permission';

let roles = Object.values(ROLE_INFO);

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const roleName = searchParams.get('name') as Role;

  if (roleName) {
    const role = roles.find(r => r.name === roleName);
    if (!role) {
      return NextResponse.json({
        success: false,
        message: 'Role not found'
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      data: role
    });
  }

  return NextResponse.json({
    success: true,
    data: roles,
    total: roles.length
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, label, description, permissions } = body;

    if (roles.find(r => r.name === name)) {
      return NextResponse.json({
        success: false,
        message: 'Role already exists'
      }, { status: 400 });
    }

    const newRole = {
      id: `role_${Date.now()}`,
      name: name as Role,
      label,
      description,
      permissions: permissions as Permission[],
      level: roles.length
    };

    roles.push(newRole);

    return NextResponse.json({
      success: true,
      message: 'Role created successfully',
      data: newRole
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
    const { name, ...updates } = body;

    const roleIndex = roles.findIndex(r => r.name === name);
    if (roleIndex === -1) {
      return NextResponse.json({
        success: false,
        message: 'Role not found'
      }, { status: 404 });
    }

    roles[roleIndex] = { ...roles[roleIndex], ...updates };

    return NextResponse.json({
      success: true,
      message: 'Role updated successfully',
      data: roles[roleIndex]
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
    const name = searchParams.get('name') as Role;

    const roleIndex = roles.findIndex(r => r.name === name);
    if (roleIndex === -1) {
      return NextResponse.json({
        success: false,
        message: 'Role not found'
      }, { status: 404 });
    }

    if (['super_admin', 'admin'].includes(name)) {
      return NextResponse.json({
        success: false,
        message: 'Cannot delete system roles'
      }, { status: 403 });
    }

    roles.splice(roleIndex, 1);

    return NextResponse.json({
      success: true,
      message: 'Role deleted successfully'
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'Server error'
    }, { status: 500 });
  }
}
