import type { Metadata } from 'next';
import Link from 'next/link';
import { MOCK_TRIPS } from '@/lib/mock-trips';
import TripEditClient from './TripEditClient';

interface Props {
  params: Promise<{ id: string }>;
}

export const metadata: Metadata = {
  title: '여행 수정',
};

export default async function TripEditPage({ params }: Props) {
  const { id } = await params;
  const trip = MOCK_TRIPS.find((t) => t.id === id);

  if (!trip) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <span className="text-6xl">🔍</span>
        <h2 className="mt-6 text-2xl font-bold">여행을 찾을 수 없습니다</h2>
        <Link href="/trips" className="mt-4 text-blue-600 hover:underline">내 여행으로 돌아가기</Link>
      </div>
    );
  }

  return <TripEditClient trip={trip} />;
}
