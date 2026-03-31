'use client';

import { useState, useMemo } from 'react';
import TripCard from '@/components/trip/TripCard';
import ScrollReveal from '@/components/ui/ScrollReveal';
import { MOCK_TRIPS } from '@/lib/mock-trips';

const SORT_OPTIONS = [
  { value: 'popular', label: '인기순' },
  { value: 'latest', label: '최신순' },
  { value: 'likes', label: '좋아요순' },
];

export default function ExploreClient() {
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('popular');

  const filtered = useMemo(() => {
    let result = MOCK_TRIPS;
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.city.toLowerCase().includes(q) ||
          t.country.toLowerCase().includes(q)
      );
    }
    if (sort === 'likes') result = [...result].sort((a, b) => b.likes - a.likes);
    if (sort === 'latest') result = [...result].sort((a, b) => b.startDate.localeCompare(a.startDate));
    if (sort === 'popular') result = [...result].sort((a, b) => b.views - a.views);
    return result;
  }, [search, sort]);

  return (
    <>
      {/* 검색 & 정렬 */}
      <ScrollReveal variant="fade-down" duration={400}>
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative sm:w-96">
            <svg className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="도시, 국가로 검색..."
              className="w-full rounded-2xl border border-gray-200 bg-gray-50/50 py-3 pl-11 pr-4 text-sm transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-800/50 dark:focus:bg-gray-800 dark:text-gray-100"
            />
          </div>
          <div className="flex gap-2">
            {SORT_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                onClick={() => setSort(opt.value)}
                className={`rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  sort === opt.value
                    ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-md shadow-blue-500/20'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-gray-600'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* 그리드 - 각 카드에 stagger 애니메이션 */}
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {filtered.map((trip, i) => (
          <ScrollReveal key={trip.id} variant="fade-up" delay={i * 80} duration={500}>
            <TripCard trip={trip} />
          </ScrollReveal>
        ))}
      </div>
      {filtered.length === 0 && (
        <div className="flex flex-col items-center py-24">
          <span className="text-5xl">🔍</span>
          <p className="mt-4 text-gray-400">검색 결과가 없습니다.</p>
        </div>
      )}
    </>
  );
}
