import { NextResponse } from 'next/server';
import { Role, ROLE_PERMISSIONS, ROLE_INFO } from '@/types/permission';
import { 
  getUsers, 
  findUserByUsername, 
  addUser, 
  updateUser as updateUserData, 
  deleteUser as deleteUserData,
  UserData 
} from '@/lib/sharedUsers';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const role = searchParams.get('role') as Role;
  const search = searchParams.get('search');
  
  const allUsers = await getUsers();
  let filteredUsers = [...allUsers];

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

    if (await findUserByUsername(username)) {
      return NextResponse.json({
        success: false,
        message: 'Username already exists'
      }, { status: 400 });
    }

    const newUser: UserData = {
      id: `user_${Date.now()}`,
      username,
      password,
      role: role as Role,
      email,
      status: 'active'
    };

    await addUser(newUser);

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

    const updatedUser = await updateUserData(id, updates);

    if (!updatedUser) {
      return NextResponse.json({
        success: false,
        message: 'User not found'
      }, { status: 404 });
    }

    return NextResponse.json({
      success: true,
      message: 'User updated successfully',
      user: {
        ...updatedUser,
        permissions: ROLE_PERMISSIONS[updatedUser.role],
        roleInfo: ROLE_INFO[updatedUser.role]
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

    const success = await deleteUserData(id || '');

    if (!success) {
      return NextResponse.json({
        success: false,
        message: 'User not found'
      }, { status: 404 });
    }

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
