'use client';

import Link from 'next/link';
import { MOCK_TRIPS } from '@/lib/mock-trips';
import { Badge } from '@/components/ui';
import ScrollReveal from '@/components/ui/ScrollReveal';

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

export default function MyTripsClient() {
  const myTrips = MOCK_TRIPS.slice(0, 3);

  if (myTrips.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24">
        <span className="text-7xl">🗺️</span>
        <h2 className="mt-6 text-2xl font-bold">아직 여행이 없습니다</h2>
        <p className="mt-2 text-gray-500">첫 번째 여행 일정을 만들어보세요!</p>
        <Link href="/trips/new" className="mt-6 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-8 py-3 font-semibold text-white shadow-md transition-all hover:shadow-lg">
          여행 만들기
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {myTrips.map((trip, i) => (
        <ScrollReveal key={trip.id} variant="fade-up" delay={i * 100}>
          <Link
            href={`/trips/${trip.id}`}
            className="hover-lift group flex flex-col gap-4 overflow-hidden rounded-2xl border border-gray-200/60 bg-white dark:border-gray-700/60 dark:bg-gray-800 sm:flex-row sm:items-center"
          >
            <div className={`h-28 w-full flex-shrink-0 sm:h-24 sm:w-36 ${countryGradients[trip.country] || 'gradient-default'}`} />
            <div className="min-w-0 flex-1 p-4 sm:py-4 sm:pr-4 sm:pl-0">
              <div className="flex items-center gap-2.5">
                <h3 className="truncate text-lg font-bold transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
                  {trip.title}
                </h3>
                <Badge variant="info">{trip.dayCount}일</Badge>
              </div>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {trip.city}, {trip.country} &middot; {trip.startDate} ~ {trip.endDate}
              </p>
            </div>
            <div className="flex gap-5 px-4 pb-4 text-sm text-gray-500 dark:text-gray-400 sm:flex-col sm:items-end sm:gap-1 sm:pb-0 sm:pr-6">
              <span>❤️ {trip.likes}</span>
              <span>👁️ {trip.views}</span>
            </div>
          </Link>
        </ScrollReveal>
      ))}
    </div>
  );
}
