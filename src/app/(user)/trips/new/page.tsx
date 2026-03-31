import type { Metadata } from 'next';
import TripFormClient from './TripFormClient';

export const metadata: Metadata = {
  title: '새 여행 만들기',
  description: '새로운 여행 일정을 만들어보세요.',
};

export default function NewTripPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold">새 여행 만들기</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">여행 기본 정보를 입력해주세요.</p>
      <TripFormClient />
    </div>
  );
}
