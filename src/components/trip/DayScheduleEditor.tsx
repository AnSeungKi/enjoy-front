'use client';

import { useState } from 'react';
import { Button, Badge } from '@/components/ui';
import PlaceFormModal from './PlaceFormModal';
import { PLACE_CATEGORY_LABELS, PLACE_CATEGORY_COLORS } from '@/lib/constants';
import type { TripDay, TripPlace } from '@/types/trip';

interface DayScheduleEditorProps {
  day: TripDay;
  onUpdate: (day: TripDay) => void;
}

export default function DayScheduleEditor({ day, onUpdate }: DayScheduleEditorProps) {
  const [showPlaceModal, setShowPlaceModal] = useState(false);
  const [editingPlace, setEditingPlace] = useState<TripPlace | null>(null);
  const [editingIndex, setEditingIndex] = useState<number>(-1);
  const [titleEdit, setTitleEdit] = useState(day.title || '');
  const [memoEdit, setMemoEdit] = useState('');

  const handleAddPlace = (place: Omit<TripPlace, 'id'>) => {
    const newPlace: TripPlace = { ...place, id: `temp-${Date.now()}` };
    onUpdate({ ...day, places: [...day.places, newPlace] });
  };

  const handleEditPlace = (place: Omit<TripPlace, 'id'>) => {
    const updated = [...day.places];
    updated[editingIndex] = { ...place, id: day.places[editingIndex].id };
    onUpdate({ ...day, places: updated });
    setEditingPlace(null);
    setEditingIndex(-1);
  };

  const handleDeletePlace = (index: number) => {
    const updated = day.places.filter((_, i) => i !== index);
    onUpdate({ ...day, places: updated });
  };

  const handleMovePlace = (index: number, direction: 'up' | 'down') => {
    const newIndex = direction === 'up' ? index - 1 : index + 1;
    if (newIndex < 0 || newIndex >= day.places.length) return;
    const updated = [...day.places];
    [updated[index], updated[newIndex]] = [updated[newIndex], updated[index]];
    onUpdate({ ...day, places: updated });
  };

  const handleTitleBlur = () => {
    onUpdate({ ...day, title: titleEdit });
  };

  return (
    <div className="rounded-2xl border border-gray-200/60 bg-white dark:border-gray-700/60 dark:bg-gray-800">
      {/* Day 헤더 */}
      <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 dark:border-gray-700/50">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 to-violet-500 text-sm font-bold text-white">
            {day.dayNumber}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold">Day {day.dayNumber}</span>
              <Badge variant="info" className="text-[10px]">{day.date}</Badge>
            </div>
            <input
              type="text"
              value={titleEdit}
              onChange={(e) => setTitleEdit(e.target.value)}
              onBlur={handleTitleBlur}
              placeholder="일차 제목 (예: 시부야 탐방)"
              className="mt-0.5 w-full border-none bg-transparent p-0 text-xs text-gray-500 outline-none placeholder:text-gray-300 dark:text-gray-400 dark:placeholder:text-gray-600"
            />
          </div>
        </div>
        <Button size="sm" variant="outline" onClick={() => { setEditingPlace(null); setShowPlaceModal(true); }}>
          + 장소 추가
        </Button>
      </div>

      {/* 장소 목록 */}
      <div className="p-4">
        {day.places.length === 0 ? (
          <div className="flex flex-col items-center py-8 text-center">
            <span className="text-3xl">📍</span>
            <p className="mt-2 text-sm text-gray-400">아직 장소가 없습니다.</p>
            <button
              onClick={() => { setEditingPlace(null); setShowPlaceModal(true); }}
              className="mt-3 text-sm font-medium text-blue-500 hover:text-blue-600"
            >
              첫 번째 장소를 추가해보세요
            </button>
          </div>
        ) : (
          <div className="space-y-2">
            {day.places.map((place, i) => (
              <div
                key={place.id}
                className="group flex items-center gap-3 rounded-xl border border-gray-100 bg-gray-50/50 p-3 transition-all hover:border-blue-200 hover:bg-blue-50/30 dark:border-gray-700 dark:bg-gray-800/50 dark:hover:border-blue-800 dark:hover:bg-blue-900/10"
              >
                {/* 순서 번호 */}
                <div className="flex flex-col items-center gap-0.5">
                  <button
                    onClick={() => handleMovePlace(i, 'up')}
                    disabled={i === 0}
                    className="text-gray-300 hover:text-gray-500 disabled:invisible"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
                  </button>
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gray-200 text-xs font-bold text-gray-600 dark:bg-gray-600 dark:text-gray-300">
                    {i + 1}
                  </span>
                  <button
                    onClick={() => handleMovePlace(i, 'down')}
                    disabled={i === day.places.length - 1}
                    className="text-gray-300 hover:text-gray-500 disabled:invisible"
                  >
                    <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                  </button>
                </div>

                {/* 카테고리 아이콘 */}
                <div className={`h-2 w-2 flex-shrink-0 rounded-full ${PLACE_CATEGORY_COLORS[place.category]}`} />

                {/* 장소 정보 */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold">{place.name}</span>
                    <span className="rounded bg-gray-100 px-1.5 py-0.5 text-[10px] text-gray-500 dark:bg-gray-700 dark:text-gray-400">
                      {PLACE_CATEGORY_LABELS[place.category]}
                    </span>
                  </div>
                  {place.description && (
                    <p className="mt-0.5 truncate text-xs text-gray-500 dark:text-gray-400">{place.description}</p>
                  )}
                  <div className="mt-1 flex gap-3 text-[10px] text-gray-400">
                    {place.startTime && <span>🕐 {place.startTime}{place.endTime ? ` ~ ${place.endTime}` : ''}</span>}
                    {place.cost && <span>💰 {place.cost.toLocaleString()} {place.currency}</span>}
                    <span>📍 {place.coordinate.lat.toFixed(3)}, {place.coordinate.lng.toFixed(3)}</span>
                  </div>
                </div>

                {/* 액션 버튼 */}
                <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    onClick={() => { setEditingPlace(place); setEditingIndex(i); setShowPlaceModal(true); }}
                    className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-200 hover:text-gray-600 dark:hover:bg-gray-600"
                    title="수정"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" /></svg>
                  </button>
                  <button
                    onClick={() => handleDeletePlace(i)}
                    className="rounded-lg p-1.5 text-gray-400 hover:bg-red-100 hover:text-red-500 dark:hover:bg-red-900/30"
                    title="삭제"
                  >
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* 장소 추가/수정 모달 */}
      <PlaceFormModal
        isOpen={showPlaceModal}
        onClose={() => { setShowPlaceModal(false); setEditingPlace(null); setEditingIndex(-1); }}
        onSave={editingPlace ? handleEditPlace : handleAddPlace}
        initialData={editingPlace}
      />
    </div>
  );
}
