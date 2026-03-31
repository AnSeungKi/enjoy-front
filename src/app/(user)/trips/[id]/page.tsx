import type { Metadata } from 'next';
import Link from 'next/link';
import { MOCK_TRIPS } from '@/lib/mock-trips';
import TripDetailClient from './TripDetailClient';

interface Props {
  params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params;
  const trip = MOCK_TRIPS.find((t) => t.id === id);
  return {
    title: trip?.title || '여행 상세',
    description: trip?.description || '여행 일정 상세 정보',
  };
}

export default async function TripDetailPage({ params }: Props) {
  const { id } = await params;
  const trip = MOCK_TRIPS.find((t) => t.id === id);

  if (!trip) {
    return (
      <div className="flex min-h-[60vh] flex-col items-center justify-center">
        <span className="text-6xl">🔍</span>
        <h2 className="mt-6 text-2xl font-bold">여행을 찾을 수 없습니다</h2>
        <p className="mt-2 text-gray-500">존재하지 않는 여행이거나 삭제된 일정입니다.</p>
        <Link href="/" className="mt-6 rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-6 py-2.5 text-sm font-semibold text-white shadow-md">
          지도로 돌아가기
        </Link>
      </div>
    );
  }

  return <TripDetailClient trip={trip} />;
}
