'use client';

import { useMemo } from 'react';
import type { TripSummary } from '@/types/trip';
import { useTripStore } from '@/stores/useTripStore';
import TripCard from './TripCard';

interface TripListSidebarProps {
  trips: TripSummary[];
}

export default function TripListSidebar({ trips }: TripListSidebarProps) {
  const searchQuery = useTripStore((s) => s.searchQuery);
  const setSearchQuery = useTripStore((s) => s.setSearchQuery);
  const selectedTags = useTripStore((s) => s.selectedTags);
  const toggleTag = useTripStore((s) => s.toggleTag);

  const allTags = useMemo(() => {
    const tagSet = new Set<string>();
    trips.forEach((t) => t.tags.forEach((tag) => tagSet.add(tag)));
    return Array.from(tagSet);
  }, [trips]);

  const filtered = useMemo(() => {
    let result = trips;
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (t) =>
          t.title.toLowerCase().includes(q) ||
          t.city.toLowerCase().includes(q) ||
          t.country.toLowerCase().includes(q) ||
          t.tags.some((tag) => tag.toLowerCase().includes(q))
      );
    }
    if (selectedTags.length > 0) {
      result = result.filter((t) => selectedTags.some((tag) => t.tags.includes(tag)));
    }
    return result;
  }, [trips, searchQuery, selectedTags]);

  return (
    <div className="flex h-full flex-col">
      {/* 검색 */}
      <div className="border-b border-gray-200 p-4 dark:border-gray-700">
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400"
            fill="none" viewBox="0 0 24 24" stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="도시, 국가, 태그 검색..."
            className="w-full rounded-lg border border-gray-300 py-2 pl-10 pr-4 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
          />
        </div>

        {/* 태그 필터 */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {allTags.slice(0, 10).map((tag) => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`rounded-full px-2.5 py-1 text-xs transition-colors ${
                selectedTags.includes(tag)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300'
              }`}
            >
              #{tag}
            </button>
          ))}
        </div>
      </div>

      {/* 여행 목록 */}
      <div className="flex-1 overflow-y-auto p-4">
        <p className="mb-3 text-sm text-gray-500 dark:text-gray-400">
          {filtered.length}개의 여행 일정
        </p>
        <div className="space-y-4">
          {filtered.map((trip) => (
            <TripCard key={trip.id} trip={trip} />
          ))}
          {filtered.length === 0 && (
            <p className="py-8 text-center text-sm text-gray-400">검색 결과가 없습니다.</p>
          )}
        </div>
      </div>
    </div>
  );
}
