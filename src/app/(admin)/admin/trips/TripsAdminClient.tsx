'use client';

import { useState, useMemo } from 'react';
import { MOCK_TRIPS } from '@/lib/mock-trips';
import { Badge } from '@/components/ui';

export default function TripsAdminClient() {
  const [search, setSearch] = useState('');

  const filtered = useMemo(() => {
    if (!search) return MOCK_TRIPS;
    const q = search.toLowerCase();
    return MOCK_TRIPS.filter(
      (t) => t.title.toLowerCase().includes(q) || t.city.toLowerCase().includes(q) || t.author.name.toLowerCase().includes(q)
    );
  }, [search]);

  return (
    <div className="mt-6">
      <div className="relative mb-4 sm:w-80">
        <svg className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
        </svg>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="여행 제목, 도시, 작성자 검색..."
          className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-800"
        />
      </div>

      {/* 데스크톱 테이블 */}
      <div className="hidden overflow-x-auto rounded-xl border border-gray-200 dark:border-gray-700 md:block">
        <table className="w-full text-left text-sm">
          <thead className="border-b bg-gray-50 dark:bg-gray-800">
            <tr>
              <th className="px-4 py-3 font-medium text-gray-500">제목</th>
              <th className="px-4 py-3 font-medium text-gray-500">도시</th>
              <th className="px-4 py-3 font-medium text-gray-500">작성자</th>
              <th className="px-4 py-3 font-medium text-gray-500">기간</th>
              <th className="px-4 py-3 font-medium text-gray-500">좋아요</th>
              <th className="px-4 py-3 font-medium text-gray-500">조회수</th>
            </tr>
          </thead>
          <tbody className="divide-y dark:divide-gray-700">
            {filtered.map((trip) => (
              <tr key={trip.id} className="hover:bg-gray-50 dark:hover:bg-gray-800/50">
                <td className="px-4 py-3 font-medium">{trip.title}</td>
                <td className="px-4 py-3"><Badge variant="info">{trip.city}, {trip.country}</Badge></td>
                <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{trip.author.name}</td>
                <td className="px-4 py-3 text-gray-600 dark:text-gray-400">{trip.dayCount}일</td>
                <td className="px-4 py-3">❤️ {trip.likes}</td>
                <td className="px-4 py-3">👁️ {trip.views}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* 모바일 카드 */}
      <div className="space-y-3 md:hidden">
        {filtered.map((trip) => (
          <div key={trip.id} className="rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800">
            <h3 className="font-medium">{trip.title}</h3>
            <p className="mt-1 text-sm text-gray-500">{trip.city}, {trip.country}</p>
            <div className="mt-2 flex items-center justify-between text-sm text-gray-500">
              <span>{trip.author.name}</span>
              <span>❤️ {trip.likes} &middot; 👁️ {trip.views}</span>
            </div>
          </div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="py-8 text-center text-gray-400">검색 결과가 없습니다.</p>
      )}
    </div>
  );
}
