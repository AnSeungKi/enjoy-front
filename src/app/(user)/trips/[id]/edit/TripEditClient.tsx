'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Input } from '@/components/ui';
import ScrollReveal from '@/components/ui/ScrollReveal';
import DayScheduleEditor from '@/components/trip/DayScheduleEditor';
import type { TripSummary, TripDay } from '@/types/trip';

function generateDays(startDate: string, endDate: string, existingDays: TripDay[]): TripDay[] {
  if (!startDate || !endDate) return existingDays;
  const start = new Date(startDate);
  const end = new Date(endDate);
  const days: TripDay[] = [];
  let current = new Date(start);
  let dayNum = 1;

  while (current <= end) {
    const existing = existingDays.find((d) => d.dayNumber === dayNum);
    days.push(
      existing || {
        id: `day-${dayNum}`,
        dayNumber: dayNum,
        date: current.toISOString().split('T')[0],
        title: '',
        places: [],
      }
    );
    current.setDate(current.getDate() + 1);
    dayNum++;
  }
  return days;
}

interface TripEditClientProps {
  trip: TripSummary;
}

export default function TripEditClient({ trip }: TripEditClientProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'info' | 'schedule'>('info');

  const [form, setForm] = useState({
    title: trip.title,
    description: trip.description,
    country: trip.country,
    city: trip.city,
    startDate: trip.startDate,
    endDate: trip.endDate,
    tags: trip.tags.join(', '),
    isPublic: true,
  });

  const [days, setDays] = useState<TripDay[]>(() =>
    generateDays(trip.startDate, trip.endDate, [])
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = e.target;
    const value = target.type === 'checkbox' ? (target as HTMLInputElement).checked : target.value;
    setForm((prev) => ({ ...prev, [target.name]: value }));
  };

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange(e);
    const newForm = { ...form, [e.target.name]: e.target.value };
    if (newForm.startDate && newForm.endDate && newForm.startDate <= newForm.endDate) {
      setDays((prev) => generateDays(newForm.startDate, newForm.endDate, prev));
    }
  };

  const handleDayUpdate = (updated: TripDay) => {
    setDays((prev) => prev.map((d) => (d.dayNumber === updated.dayNumber ? updated : d)));
  };

  const totalPlaces = useMemo(() => days.reduce((sum, d) => sum + d.places.length, 0), [days]);

  const handleSubmit = () => {
    const tripData = {
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      days,
    };
    console.log('Updated trip data:', tripData);
    // TODO: API 호출 (PUT /api/v1/trips/:id)
    alert('여행이 수정되었습니다!');
    router.push(`/trips/${trip.id}`);
  };

  const tabs = [
    { key: 'info' as const, label: '기본 정보', icon: '📝' },
    { key: 'schedule' as const, label: '상세 일정', icon: '📅' },
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-8 sm:px-6 lg:px-8">
      <ScrollReveal variant="fade" duration={300}>
        <button
          onClick={() => router.back()}
          className="mb-6 inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm text-gray-500 transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          뒤로가기
        </button>
      </ScrollReveal>

      <ScrollReveal variant="fade-up" duration={400}>
        <h1 className="text-3xl font-extrabold">
          여행 <span className="text-gradient">수정</span>
        </h1>
        <p className="mt-2 text-gray-500 dark:text-gray-400">
          {trip.title} — {trip.city}, {trip.country}
        </p>
      </ScrollReveal>

      {/* 탭 */}
      <div className="mt-8 flex gap-2 border-b border-gray-200 dark:border-gray-700">
        {tabs.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`flex items-center gap-2 border-b-2 px-4 py-3 text-sm font-medium transition-colors ${
              activeTab === tab.key
                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                : 'border-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            <span>{tab.icon}</span>
            {tab.label}
            {tab.key === 'schedule' && totalPlaces > 0 && (
              <span className="rounded-full bg-blue-100 px-1.5 py-0.5 text-[10px] font-bold text-blue-600 dark:bg-blue-900/50 dark:text-blue-300">
                {totalPlaces}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* 기본 정보 탭 */}
      {activeTab === 'info' && (
        <ScrollReveal variant="fade-up" duration={300}>
          <div className="mt-6 space-y-6">
            <Input label="여행 제목" name="title" value={form.title} onChange={handleChange} required fullWidth />

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">설명</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                rows={3}
                className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-800/50 dark:focus:bg-gray-800"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input label="국가" name="country" value={form.country} onChange={handleChange} required fullWidth />
              <Input label="도시" name="city" value={form.city} onChange={handleChange} required fullWidth />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input label="출발일" name="startDate" type="date" value={form.startDate} onChange={handleDateChange} required fullWidth />
              <Input label="도착일" name="endDate" type="date" value={form.endDate} onChange={handleDateChange} required fullWidth />
            </div>

            <Input label="태그" name="tags" value={form.tags} onChange={handleChange} placeholder="쉼표로 구분" fullWidth />

            <div className="flex items-center gap-3">
              <input type="checkbox" id="isPublic" name="isPublic" checked={form.isPublic} onChange={handleChange} className="h-4 w-4 rounded border-gray-300 text-blue-600" />
              <label htmlFor="isPublic" className="text-sm text-gray-700 dark:text-gray-300">공개</label>
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* 상세 일정 탭 */}
      {activeTab === 'schedule' && (
        <ScrollReveal variant="fade-up" duration={300}>
          <div className="mt-6">
            <div className="mb-4 rounded-2xl bg-blue-50 p-4 dark:bg-blue-900/20">
              <p className="text-xs text-blue-500 dark:text-blue-400">
                각 Day에서 "장소 추가" 버튼으로 방문 장소를 등록하세요. 지도를 클릭하면 위치가 자동 설정됩니다.
              </p>
            </div>

            <div className="space-y-4">
              {days.map((day) => (
                <DayScheduleEditor
                  key={day.id}
                  day={day}
                  onUpdate={handleDayUpdate}
                />
              ))}
            </div>

            {days.length === 0 && (
              <div className="flex flex-col items-center py-12">
                <span className="text-4xl">📅</span>
                <p className="mt-3 text-sm text-gray-400">출발일과 도착일을 먼저 설정해주세요.</p>
                <button onClick={() => setActiveTab('info')} className="mt-2 text-sm text-blue-500 hover:underline">
                  기본 정보 탭으로 이동
                </button>
              </div>
            )}
          </div>
        </ScrollReveal>
      )}

      {/* 하단 저장 버튼 */}
      <div className="mt-8 flex gap-3 border-t border-gray-200 pt-6 dark:border-gray-700">
        <Button variant="outline" onClick={() => router.back()}>취소</Button>
        <Button onClick={handleSubmit}>저장하기</Button>
      </div>
    </div>
  );
}
