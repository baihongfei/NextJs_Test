import { NextResponse } from 'next/server';
import { Role, ROLE_PERMISSIONS } from '@/types/permission';
import { findUser } from '@/lib/sharedUsers';

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    
    // 验证用户
    const user = await findUser(username, password);
    
    if (user) {
      // 检查用户状态
      if (user.status !== 'active') {
        return NextResponse.json({
          success: false,
          message: 'Account is inactive'
        }, { status: 403 });
      }
      
      // 获取用户的权限
      const permissions = ROLE_PERMISSIONS[user.role as Role] || [];
      
      return NextResponse.json({
        success: true,
        message: 'loginSuccess',
        token: `token_${user.id}_${Date.now()}`,
        user: { 
          id: user.id, 
          username: user.username, 
          role: user.role 
        },
        permissions: permissions
      });
    } else {
      return NextResponse.json({
        success: false,
        message: 'loginFailed'
      }, { status: 401 });
    }
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'Server error'
    }, { status: 500 });
  }
}