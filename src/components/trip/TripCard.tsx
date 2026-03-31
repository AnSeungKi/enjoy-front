'use client';

import Link from 'next/link';
import type { TripSummary } from '@/types/trip';
import { Badge } from '@/components/ui';
import { useTripStore } from '@/stores/useTripStore';

const countryGradients: Record<string, string> = {
  '일본': 'gradient-tokyo',
  '프랑스': 'gradient-paris',
  '태국': 'gradient-bangkok',
  '미국': 'gradient-newyork',
  '대한민국': 'gradient-jeju',
  '영국': 'gradient-london',
  '인도네시아': 'gradient-bali',
  '튀르키예': 'gradient-istanbul',
};

const countryEmoji: Record<string, string> = {
  '일본': '🗼',
  '프랑스': '🗼',
  '태국': '🏖️',
  '미국': '🗽',
  '대한민국': '🏝️',
  '영국': '🏰',
  '인도네시아': '🏄',
  '튀르키예': '🕌',
};

interface TripCardProps {
  trip: TripSummary;
}

export default function TripCard({ trip }: TripCardProps) {
  const setHoveredTripId = useTripStore((s) => s.setHoveredTripId);
  const setSelectedTripId = useTripStore((s) => s.setSelectedTripId);
  const gradient = countryGradients[trip.country] || 'gradient-default';
  const emoji = countryEmoji[trip.country] || '🌍';

  return (
    <Link
      href={`/trips/${trip.id}`}
      className="hover-lift group block overflow-hidden rounded-2xl border border-gray-200/60 bg-white dark:border-gray-700/60 dark:bg-gray-800"
      onMouseEnter={() => setHoveredTripId(trip.id)}
      onMouseLeave={() => setHoveredTripId(null)}
      onClick={() => setSelectedTripId(trip.id)}
    >
      {/* 커버 */}
      <div className={`relative h-44 overflow-hidden sm:h-52 ${gradient}`}>
        <div className="absolute inset-0 flex items-center justify-center text-6xl opacity-20 transition-transform duration-500 group-hover:scale-110">
          {emoji}
        </div>
        {/* 하단 그라디언트 오버레이 */}
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/40 to-transparent" />
        <div className="absolute bottom-3 left-3 flex items-center gap-2">
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-xs font-semibold text-gray-800 shadow-sm backdrop-blur-sm">
            {trip.dayCount}일 일정
          </span>
        </div>
        <div className="absolute bottom-3 right-3">
          <span className="rounded-full bg-black/30 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm">
            📍 {trip.city}
          </span>
        </div>
      </div>

      {/* 내용 */}
      <div className="p-4">
        <h3 className="truncate text-base font-bold transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
          {trip.title}
        </h3>
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          {trip.city}, {trip.country}
        </p>
        <p className="mt-2.5 text-sm leading-relaxed text-gray-600 line-clamp-2 dark:text-gray-400">
          {trip.description}
        </p>

        {/* 태그 */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {trip.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-500 transition-colors group-hover:bg-blue-50 group-hover:text-blue-600 dark:bg-gray-700 dark:text-gray-400 dark:group-hover:bg-blue-900/30 dark:group-hover:text-blue-300"
            >
              #{tag}
            </span>
          ))}
        </div>

        {/* 하단 */}
        <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 dark:border-gray-700/50">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-violet-400 text-[10px] font-bold text-white">
              {trip.author.name[0]}
            </div>
            <span className="text-xs font-medium text-gray-600 dark:text-gray-400">{trip.author.name}</span>
          </div>
          <div className="flex items-center gap-3 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <svg className="h-3.5 w-3.5" fill="currentColor" viewBox="0 0 20 20">
                <path d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" />
              </svg>
              {trip.likes}
            </span>
            <span className="flex items-center gap-1">
              <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
              </svg>
              {trip.views}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
