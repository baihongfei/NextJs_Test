import { redirect } from 'next/navigation';

// 默认跳转到登录页
export default function Home() {
  redirect('/login');
}