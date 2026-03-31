'use client';

import { useState } from 'react';
import MapWrapper from '@/components/map/MapWrapper';
import TripListSidebar from '@/components/trip/TripListSidebar';
import { MOCK_TRIPS } from '@/lib/mock-trips';

export default function HomePageClient() {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div className="relative flex h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)]">
      {/* 사이드바 - 여행 목록 */}
      <div
        className={`absolute inset-y-0 left-0 z-20 w-full bg-white transition-transform duration-300 dark:bg-gray-900 sm:w-96 sm:border-r sm:border-gray-200 sm:dark:border-gray-700 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <TripListSidebar trips={MOCK_TRIPS} />
      </div>

      {/* 사이드바 토글 버튼 */}
      <button
        onClick={() => setSidebarOpen(!sidebarOpen)}
        className={`absolute z-30 rounded-r-lg bg-white p-2 shadow-md transition-all dark:bg-gray-800 ${
          sidebarOpen ? 'left-full sm:left-96' : 'left-0'
        } top-4`}
        aria-label={sidebarOpen ? '사이드바 닫기' : '사이드바 열기'}
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d={sidebarOpen ? 'M15 19l-7-7 7-7' : 'M9 5l7 7-7 7'}
          />
        </svg>
      </button>

      {/* 지도 */}
      <div className="flex-1">
        <MapWrapper trips={MOCK_TRIPS} />
      </div>
    </div>
  );
}
