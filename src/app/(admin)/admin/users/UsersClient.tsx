'use client';

import { useState, useMemo } from 'react';
import { Badge } from '@/components/ui';

const MOCK_USERS = Array.from({ length: 20 }, (_, i) => ({
  id: String(i + 1),
  name: ['여행러김', '유럽마니아', '배낭여행자', '도시탐험가', '제주사랑', '영국덕후', '서퍼걸', '역사여행가'][i % 8],
  email: `user${i + 1}@enjoy.travel`,
  role: i % 7 === 0 ? 'admin' as const : 'user' as const,
  status: i % 9 === 0 ? 'inactive' as const : 'active' as const,
  tripCount: Math.floor(Math.random() * 20),
  createdAt: `2025-${String(Math.floor(Math.random() * 12) + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
}));

const PAGE_SIZE = 10;

export default function UsersClient() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!search) return MOCK_USERS;
    const q = search.toLowerCase();
    return MOCK_USERS.filter((u) => u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q));
  }, [search]);

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  return (
    <div className="mt-6">
      {/* 검색 */}
      <div className="relative mb-4 sm:w-80">
        <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          placeholder="이름 또는 이메일 검색..."
          className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-800"
        />
      </div>

      {/* 데스크톱 테이블 */}
      <div className="hidden overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-3 font-medium text-gray-500">이름</th>
              <th className="px-4 py-3 font-medium text-gray-500">이메일</th>
              <th className="px-4 py-3 font-medium text-gray-500">역할</th>
              <th className="px-4 py-3 font-medium text-gray-500">상태</th>
              <th className="px-4 py-3 font-medium text-gray-500">여행 수</th>
              <th className="px-4 py-3 font-medium text-gray-500">가입일</th>
            </tr>
          </thead>
          <tbody className="divide-y dark:divide-gray-700">
            {paginated.map((user) => (
              <tr key={user.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="px-4 py-3 font-medium">{user.name}</td>
                <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{user.email}</td>
                <td className="px-4 py-3"><Badge variant={user.role === 'admin' ? 'warning' : 'default'}>{user.role}</Badge></td>
                <td className="px-4 py-3"><Badge variant={user.status === 'active' ? 'success' : 'danger'}>{user.status}</Badge></td>
                <td className="px-4 py-3">{user.tripCount}</td>
                <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{user.createdAt}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 모바일 카드 */}
      <div className="space-y-3 md:hidden">
        {paginated.map((user) => (
          <div key={user.id} className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
            <div className="flex items-center justify-between">
              <h3 className="font-medium">{user.name}</h3>
              <Badge variant={user.status === 'active' ? 'success' : 'danger'}>{user.status}</Badge>
            </div>
            <p className="mt-1 text-sm text-gray-500">{user.email}</p>
            <div className="mt-2 flex items-center justify-between text-sm">
              <Badge variant={user.role === 'admin' ? 'warning' : 'default'}>{user.role}</Badge>
              <span className="text-gray-500">여행 {user.tripCount}개</span>
            </div>
          </div>
        ))}
      </div>

      {/* 페이지네이션 */}
      {totalPages > 1 && (
        <div className="mt-4 flex items-center justify-center gap-2">
          <button onClick={() => setPage((p) => Math.max(1, p - 1))} disabled={page === 1} className="rounded-lg px-3 py-2 text-sm hover:bg-gray-100 disabled:opacity-50 dark:hover:bg-gray-700">이전</button>
          <span className="text-sm">{page} / {totalPages}</span>
          <button onClick={() => setPage((p) => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="rounded-lg px-3 py-2 text-sm hover:bg-gray-100 disabled:opacity-50 dark:hover:bg-gray-700">다음</button>
        </div>
      )}
    </div>
  );
}
