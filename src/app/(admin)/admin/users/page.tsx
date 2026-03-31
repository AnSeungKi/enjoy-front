import type { Metadata } from 'next';
import UsersClient from './UsersClient';

export const metadata: Metadata = {
  title: '사용자 관리',
};

export default function AdminUsersPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold md:text-3xl">사용자 관리</h1>
      <UsersClient />
    </div>
  );
}
