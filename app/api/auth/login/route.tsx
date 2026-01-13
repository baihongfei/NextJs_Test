import { NextResponse } from 'next/server';

// 模拟用户数据库
const users = [
  { id: '1', username: 'admin', password: '123456' }, // 测试账号
];

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    
    // 验证用户
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
      return NextResponse.json({
        success: true,
        message: 'loginSuccess',
        token: `token_${user.id}_${Date.now()}`,
        user: { id: user.id, username: user.username }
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