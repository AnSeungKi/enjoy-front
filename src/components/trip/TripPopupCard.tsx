import Link from 'next/link';
import type { TripSummary } from '@/types/trip';

interface TripPopupCardProps {
  trip: TripSummary;
}

export default function TripPopupCard({ trip }: TripPopupCardProps) {
  return (
    <div className="min-w-[220px]">
      <h3 className="text-sm font-bold leading-tight">{trip.title}</h3>
      <p className="mt-1 text-xs text-gray-500">
        {trip.city}, {trip.country}
      </p>
      <p className="mt-1 text-xs text-gray-600 line-clamp-2">{trip.description}</p>
      <div className="mt-2 flex items-center justify-between text-xs text-gray-400">
        <span>{trip.dayCount}일 일정</span>
        <span>{trip.author.name}</span>
      </div>
      <Link
        href={`/trips/${trip.id}`}
        className="mt-2 block rounded-md bg-blue-600 px-3 py-1.5 text-center text-xs font-medium text-white hover:bg-blue-700"
      >
        일정 보기
      </Link>
    </div>
  );
}
