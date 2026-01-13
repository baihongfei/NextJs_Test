import { NextResponse } from 'next/server';

// 模拟用户数据库
let users = [
  { id: '1', username: 'admin', password: '123456' },
];

export async function POST(request: Request) {
  try {
    const { username, password } = await request.json();
    
    // 检查用户名是否存在
    const exists = users.some(u => u.username === username);
    if (exists) {
      return NextResponse.json({
        success: false,
        message: 'registerFailed'
      }, { status: 400 });
    }
    
    // 创建新用户
    const newUser = {
      id: Date.now().toString(),
      username,
      password
    };
    users.push(newUser);
    
    return NextResponse.json({
      success: true,
      message: 'registerSuccess'
    });
  } catch (error) {
    return NextResponse.json({
      success: false,
      message: 'Server error'
    }, { status: 500 });
  }
}