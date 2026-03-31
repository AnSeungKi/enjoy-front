'use client';

import { useUIStore } from '@/stores/useUIStore';

export default function Topbar() {
  const toggleSidebar = useUIStore((s) => s.toggleSidebar);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 dark:border-gray-700 dark:bg-gray-800 md:px-6">
      <button
        className="rounded-lg p-2 hover:bg-gray-100 lg:hidden dark:hover:bg-gray-700"
        onClick={toggleSidebar}
        aria-label="사이드바 토글"
      >
        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <div className="flex items-center gap-3">
        <span className="text-sm text-gray-600 dark:text-gray-400">관리자</span>
      </div>
    </header>
  );
}
