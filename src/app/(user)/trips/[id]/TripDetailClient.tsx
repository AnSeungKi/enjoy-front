'use client';

import Link from 'next/link';
import type { TripSummary } from '@/types/trip';
import { Badge } from '@/components/ui';
import ScrollReveal from '@/components/ui/ScrollReveal';
import TripDetailMap from './TripDetailMap';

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

interface TripDetailClientProps {
  trip: TripSummary;
}

export default function TripDetailClient({ trip }: TripDetailClientProps) {
  const gradient = countryGradients[trip.country] || 'gradient-default';

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      {/* 뒤로가기 */}
      <ScrollReveal variant="fade" duration={300}>
        <Link
          href="/explore"
          className="mb-6 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          뒤로가기
        </Link>
      </ScrollReveal>

      {/* 히어로 헤더 */}
      <ScrollReveal variant="fade-up" duration={500}>
        <div className={`relative mb-8 overflow-hidden rounded-3xl ${gradient} p-8 text-white sm:p-12`}>
          <div className="absolute inset-0 bg-black/20" />
          <div className="relative z-10">
            <div className="flex items-start justify-between">
              <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">{trip.title}</h1>
              <Link
                href={`/trips/${trip.id}/edit`}
                className="flex-shrink-0 rounded-xl bg-white/20 px-4 py-2 text-sm font-medium backdrop-blur-sm transition-colors hover:bg-white/30"
              >
                ✏️ 수정
              </Link>
            </div>
            <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-white/80">
              <span className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 backdrop-blur-sm">
                📍 {trip.city}, {trip.country}
              </span>
              <span className="flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 backdrop-blur-sm">
                📅 {trip.startDate} ~ {trip.endDate}
              </span>
              <span className="rounded-full bg-white/20 px-3 py-1 backdrop-blur-sm">
                {trip.dayCount}일 일정
              </span>
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* 지도 */}
      <ScrollReveal variant="fade-up" delay={100} duration={500}>
        <div className="mb-8 h-64 overflow-hidden rounded-2xl shadow-lg sm:h-80">
          <TripDetailMap lat={trip.coordinate.lat} lng={trip.coordinate.lng} title={trip.title} />
        </div>
      </ScrollReveal>

      {/* 설명 */}
      <ScrollReveal variant="fade-up" delay={150}>
        <div className="mb-8 rounded-2xl border border-gray-200/60 bg-white p-6 dark:border-gray-700/60 dark:bg-gray-800 sm:p-8">
          <h2 className="text-xl font-bold">소개</h2>
          <p className="mt-4 text-base leading-relaxed text-gray-600 dark:text-gray-300">{trip.description}</p>

          {/* 태그 */}
          <div className="mt-6 flex flex-wrap gap-2">
            {trip.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-gray-100 px-3.5 py-1.5 text-sm font-medium text-gray-600 transition-colors hover:bg-blue-50 hover:text-blue-600 dark:bg-gray-700 dark:text-gray-300 dark:hover:bg-blue-900/30 dark:hover:text-blue-300"
              >
                #{tag}
              </span>
            ))}
          </div>
        </div>
      </ScrollReveal>

      {/* 작성자 */}
      <ScrollReveal variant="fade-up" delay={200}>
        <div className="mb-8 flex items-center justify-between rounded-2xl border border-gray-200/60 bg-gradient-to-r from-gray-50 to-white p-5 dark:border-gray-700/60 dark:from-gray-800 dark:to-gray-800/50">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-blue-400 to-violet-400 text-lg font-bold text-white shadow-md">
              {trip.author.name[0]}
            </div>
            <div>
              <p className="font-semibold">{trip.author.name}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">여행 크리에이터</p>
            </div>
          </div>
          <div className="flex gap-5 text-sm text-gray-500 dark:text-gray-400">
            <span className="flex items-center gap-1.5">
              <span className="text-base">❤️</span> {trip.likes}
            </span>
            <span className="flex items-center gap-1.5">
              <span className="text-base">👁️</span> {trip.views}
            </span>
          </div>
        </div>
      </ScrollReveal>

      {/* 상세 일정 */}
      <ScrollReveal variant="fade-up" delay={250}>
        <h2 className="text-xl font-bold">상세 일정</h2>
      </ScrollReveal>
      <div className="mt-5 space-y-4">
        {Array.from({ length: trip.dayCount }, (_, i) => (
          <ScrollReveal key={i} variant="fade-left" delay={300 + i * 80}>
            <div className="group relative rounded-2xl border border-gray-200/60 bg-white p-5 transition-all hover:shadow-md dark:border-gray-700/60 dark:bg-gray-800 dark:hover:border-gray-600">
              {/* 타임라인 dot */}
              <div className="absolute -left-3 top-6 h-6 w-6 rounded-full border-4 border-white bg-gradient-to-br from-blue-400 to-violet-400 shadow-sm dark:border-gray-900" />
              <div className="ml-4">
                <div className="flex items-center gap-3">
                  <h3 className="text-lg font-bold">Day {i + 1}</h3>
                  <Badge variant="info" className="text-[10px]">
                    {trip.startDate ? new Date(new Date(trip.startDate).getTime() + i * 86400000).toLocaleDateString('ko-KR', { month: 'short', day: 'numeric' }) : ''}
                  </Badge>
                </div>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  일정이 아직 등록되지 않았습니다. 장소를 추가해보세요!
                </p>
              </div>
            </div>
          </ScrollReveal>
        ))}
      </div>
    </div>
  );
}
