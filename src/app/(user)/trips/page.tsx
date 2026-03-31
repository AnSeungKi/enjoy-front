import type { Metadata } from 'next';
import Link from 'next/link';
import MyTripsClient from './MyTripsClient';

export const metadata: Metadata = {
  title: '내 여행',
  description: '나의 여행 일정을 관리하세요.',
};

export default function MyTripsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10 flex items-end justify-between">
        <div>
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
            내 <span className="text-gradient">여행</span>
          </h1>
          <p className="mt-3 text-lg text-gray-500 dark:text-gray-400">나의 여행 일정을 관리하고 공유하세요.</p>
        </div>
        <Link href="/trips/new">
          <button className="hidden rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-6 py-3 text-sm font-semibold text-white shadow-md transition-all hover:shadow-lg hover:shadow-blue-500/25 sm:block">
            + 새 여행
          </button>
        </Link>
      </div>
      <MyTripsClient />
    </div>
  );
}
