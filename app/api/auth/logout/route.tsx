import { NextResponse } from 'next/server';

export async function POST() {
  // 实际项目中可在这里清除服务端的token
  return NextResponse.json({
    success: true,
    message: 'logoutSuccess'
  });
}