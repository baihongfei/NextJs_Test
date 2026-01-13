import { NextResponse } from 'next/server';
import { getToken } from '../../../lib/auth';

export async function GET() {
  const token = getToken();
  
  if (!token) {
    return NextResponse.json({ success: false, message: 'Unauthorized' }, { status: 401 });
  }
  
  // 模拟获取用户信息
  return NextResponse.json({
    success: true,
    data: {
      id: '1',
      username: 'admin',
      email: 'admin@example.com',
      avatar: 'https://picsum.photos/200',
      role: 'admin',
      createTime: '2026-01-01'
    }
  });
}