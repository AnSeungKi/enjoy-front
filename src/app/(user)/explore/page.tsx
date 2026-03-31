import type { Metadata } from 'next';
import ExploreClient from './ExploreClient';

export const metadata: Metadata = {
  title: '여행 탐색',
  description: '전 세계 여행자들의 일정을 탐색하고 영감을 받아보세요.',
};

export default function ExplorePage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
          여행 <span className="text-gradient">탐색</span>
        </h1>
        <p className="mt-3 text-lg text-gray-500 dark:text-gray-400">
          전 세계 여행자들이 공유한 일정을 둘러보세요.
        </p>
      </div>
      <ExploreClient />
    </div>
  );
}
