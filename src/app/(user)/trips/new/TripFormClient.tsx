'use client';

import { useState, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Button, Input } from '@/components/ui';
import ScrollReveal from '@/components/ui/ScrollReveal';
import DayScheduleEditor from '@/components/trip/DayScheduleEditor';
import type { TripDay } from '@/types/trip';

const STEPS = ['기본 정보', '상세 일정', '완료'];

function generateDays(startDate: string, endDate: string): TripDay[] {
  if (!startDate || !endDate) return [];
  const start = new Date(startDate);
  const end = new Date(endDate);
  const days: TripDay[] = [];
  let current = new Date(start);
  let dayNum = 1;

  while (current <= end) {
    days.push({
      id: `day-${dayNum}`,
      dayNumber: dayNum,
      date: current.toISOString().split('T')[0],
      title: '',
      places: [],
    });
    current.setDate(current.getDate() + 1);
    dayNum++;
  }
  return days;
}

export default function TripFormClient() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    title: '',
    description: '',
    country: '',
    city: '',
    startDate: '',
    endDate: '',
    tags: '',
    isPublic: true,
  });
  const [days, setDays] = useState<TripDay[]>([]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const target = e.target;
    const value = target.type === 'checkbox' ? (target as HTMLInputElement).checked : target.value;
    setForm((prev) => ({ ...prev, [target.name]: value }));
  };

  // 날짜 변경 시 자동으로 Day 생성
  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleChange(e);
    const newForm = { ...form, [e.target.name]: e.target.value };
    if (newForm.startDate && newForm.endDate && newForm.startDate <= newForm.endDate) {
      setDays((prev) => {
        const newDays = generateDays(newForm.startDate, newForm.endDate);
        // 기존 장소 데이터 보존
        return newDays.map((nd) => {
          const existing = prev.find((d) => d.dayNumber === nd.dayNumber);
          return existing ? { ...nd, title: existing.title, places: existing.places } : nd;
        });
      });
    }
  };

  const handleDayUpdate = (updated: TripDay) => {
    setDays((prev) => prev.map((d) => (d.dayNumber === updated.dayNumber ? updated : d)));
  };

  const totalPlaces = useMemo(() => days.reduce((sum, d) => sum + d.places.length, 0), [days]);

  const canProceedStep1 = form.title && form.country && form.city && form.startDate && form.endDate && form.startDate <= form.endDate;

  const handleSubmit = () => {
    const tripData = {
      ...form,
      tags: form.tags.split(',').map((t) => t.trim()).filter(Boolean),
      days,
    };
    console.log('Trip data:', tripData);
    // TODO: API 호출
    alert('여행이 생성되었습니다!');
    router.push('/trips');
  };

  return (
    <div className="mt-8">
      {/* 스텝 인디케이터 */}
      <div className="mb-10 flex items-center justify-center gap-2">
        {STEPS.map((label, i) => (
          <div key={label} className="flex items-center gap-2">
            <button
              onClick={() => i < step && setStep(i)}
              className={`flex h-9 w-9 items-center justify-center rounded-full text-sm font-bold transition-all ${
                i === step
                  ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-md'
                  : i < step
                    ? 'bg-blue-100 text-blue-600 dark:bg-blue-900/50 dark:text-blue-300'
                    : 'bg-gray-100 text-gray-400 dark:bg-gray-700'
              }`}
            >
              {i < step ? '✓' : i + 1}
            </button>
            <span className={`hidden text-sm font-medium sm:block ${i === step ? 'text-gray-900 dark:text-white' : 'text-gray-400'}`}>
              {label}
            </span>
            {i < STEPS.length - 1 && (
              <div className={`mx-2 h-0.5 w-8 rounded-full sm:w-16 ${i < step ? 'bg-blue-400' : 'bg-gray-200 dark:bg-gray-700'}`} />
            )}
          </div>
        ))}
      </div>

      {/* Step 1: 기본 정보 */}
      {step === 0 && (
        <ScrollReveal variant="fade-up" duration={400}>
          <div className="mx-auto max-w-2xl space-y-6">
            <Input
              label="여행 제목"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="예: 도쿄 5일 맛집 투어"
              required
              fullWidth
            />

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">설명</label>
              <textarea
                name="description"
                value={form.description}
                onChange={handleChange}
                placeholder="여행에 대해 간단히 소개해주세요"
                rows={3}
                className="w-full rounded-xl border border-gray-200 bg-gray-50/50 px-4 py-3 text-sm transition-all focus:border-blue-400 focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 dark:border-gray-700 dark:bg-gray-800/50 dark:focus:bg-gray-800"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input label="국가" name="country" value={form.country} onChange={handleChange} placeholder="예: 일본" required fullWidth />
              <Input label="도시" name="city" value={form.city} onChange={handleChange} placeholder="예: 도쿄" required fullWidth />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Input label="출발일" name="startDate" type="date" value={form.startDate} onChange={handleDateChange} required fullWidth />
              <Input label="도착일" name="endDate" type="date" value={form.endDate} onChange={handleDateChange} required fullWidth />
            </div>

            {days.length > 0 && (
              <p className="text-sm text-blue-500">
                총 <strong>{days.length}일</strong> 일정이 자동 생성됩니다.
              </p>
            )}

            <Input
              label="태그"
              name="tags"
              value={form.tags}
              onChange={handleChange}
              placeholder="쉼표로 구분 (예: 맛집, 쇼핑, 힐링)"
              fullWidth
            />

            <div className="flex items-center gap-3">
              <input
                type="checkbox"
                id="isPublic"
                name="isPublic"
                checked={form.isPublic}
                onChange={handleChange}
                className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
              />
              <label htmlFor="isPublic" className="text-sm text-gray-700 dark:text-gray-300">
                다른 사람들이 이 여행 일정을 볼 수 있도록 공개합니다
              </label>
            </div>

            <div className="flex gap-3 pt-4">
              <Button type="button" variant="outline" onClick={() => router.back()}>취소</Button>
              <Button
                type="button"
                onClick={() => setStep(1)}
                disabled={!canProceedStep1}
              >
                다음: 상세 일정 작성 →
              </Button>
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* Step 2: 상세 일정 */}
      {step === 1 && (
        <ScrollReveal variant="fade-up" duration={400}>
          <div className="mx-auto max-w-3xl">
            <div className="mb-6 rounded-2xl bg-blue-50 p-4 dark:bg-blue-900/20">
              <p className="text-sm text-blue-700 dark:text-blue-300">
                <strong>{form.title}</strong> — {form.city}, {form.country} ({days.length}일)
              </p>
              <p className="mt-1 text-xs text-blue-500 dark:text-blue-400">
                각 Day에서 "장소 추가" 버튼으로 방문할 장소를 등록하세요. 지도에서 클릭하면 위치가 자동 설정됩니다.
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

            {/* 요약 */}
            <div className="mt-6 rounded-2xl border border-gray-200/60 bg-gray-50 p-4 dark:border-gray-700/60 dark:bg-gray-800/50">
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-500">등록된 장소</span>
                <span className="font-bold">{totalPlaces}개</span>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(0)}>← 이전</Button>
              <Button type="button" onClick={() => setStep(2)}>다음: 확인 →</Button>
            </div>
          </div>
        </ScrollReveal>
      )}

      {/* Step 3: 확인 & 완료 */}
      {step === 2 && (
        <ScrollReveal variant="fade-up" duration={400}>
          <div className="mx-auto max-w-2xl">
            <div className="rounded-2xl border border-gray-200/60 bg-white p-6 dark:border-gray-700/60 dark:bg-gray-800">
              <h3 className="text-lg font-bold">여행 요약</h3>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">제목</span><span className="font-medium">{form.title}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">목적지</span><span className="font-medium">{form.city}, {form.country}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">기간</span><span className="font-medium">{form.startDate} ~ {form.endDate} ({days.length}일)</span></div>
                <div className="flex justify-between"><span className="text-gray-500">장소 수</span><span className="font-medium">{totalPlaces}개</span></div>
                <div className="flex justify-between"><span className="text-gray-500">공개</span><span className="font-medium">{form.isPublic ? '공개' : '비공개'}</span></div>
                {form.tags && (
                  <div className="flex justify-between">
                    <span className="text-gray-500">태그</span>
                    <div className="flex flex-wrap gap-1">
                      {form.tags.split(',').map((t) => t.trim()).filter(Boolean).map((tag) => (
                        <span key={tag} className="rounded-full bg-gray-100 px-2 py-0.5 text-xs dark:bg-gray-700">#{tag}</span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* 일정 미리보기 */}
              <div className="mt-6 border-t border-gray-100 pt-4 dark:border-gray-700">
                <h4 className="text-sm font-bold text-gray-500">일정 미리보기</h4>
                <div className="mt-3 space-y-2">
                  {days.map((day) => (
                    <div key={day.id} className="text-sm">
                      <span className="font-medium">Day {day.dayNumber}</span>
                      <span className="ml-2 text-gray-400">{day.date}</span>
                      {day.title && <span className="ml-2 text-gray-500">— {day.title}</span>}
                      {day.places.length > 0 && (
                        <span className="ml-2 text-blue-500">{day.places.map((p) => p.name).join(' → ')}</span>
                      )}
                      {day.places.length === 0 && (
                        <span className="ml-2 text-gray-300">장소 없음</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 flex gap-3">
              <Button type="button" variant="outline" onClick={() => setStep(1)}>← 이전</Button>
              <Button type="button" onClick={handleSubmit}>
                여행 만들기 완료 🎉
              </Button>
            </div>
          </div>
        </ScrollReveal>
      )}
    </div>
  );
}
