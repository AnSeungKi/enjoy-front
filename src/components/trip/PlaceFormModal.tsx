'use client';

import { useState } from 'react';
import { Button, Input, Modal } from '@/components/ui';
import GoogleMapsProvider from '@/components/map/GoogleMapsProvider';
import PlaceMapPicker from './PlaceMapPicker';
import { PLACE_CATEGORY_LABELS } from '@/lib/constants';
import type { TripPlace, PlaceCategory } from '@/types/trip';

interface PlaceFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (place: Omit<TripPlace, 'id'>) => void;
  initialData?: TripPlace | null;
}

const categories: PlaceCategory[] = ['accommodation', 'restaurant', 'attraction', 'transport', 'shopping', 'activity', 'other'];

export default function PlaceFormModal({ isOpen, onClose, onSave, initialData }: PlaceFormModalProps) {
  const [form, setForm] = useState({
    name: initialData?.name || '',
    description: initialData?.description || '',
    category: initialData?.category || 'attraction' as PlaceCategory,
    lat: initialData?.coordinate.lat || 0,
    lng: initialData?.coordinate.lng || 0,
    startTime: initialData?.startTime || '',
    endTime: initialData?.endTime || '',
    cost: initialData?.cost?.toString() || '',
    currency: initialData?.currency || 'KRW',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleMapSelect = (lat: number, lng: number) => {
    setForm((prev) => ({ ...prev, lat, lng }));
  };

  const handleSave = () => {
    if (!form.name.trim()) return alert('장소명을 입력해주세요.');
    if (!form.lat && !form.lng) return alert('지도에서 위치를 선택해주세요.');

    onSave({
      name: form.name,
      description: form.description,
      coordinate: { lat: form.lat, lng: form.lng },
      category: form.category,
      startTime: form.startTime || undefined,
      endTime: form.endTime || undefined,
      cost: form.cost ? Number(form.cost) : undefined,
      currency: form.currency,
    });
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={initialData ? '장소 수정' : '장소 추가'} size="xl" showFooter={false}>
      <div className="space-y-5">
        {/* 지도 - 클릭으로 위치 선택 */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">
            위치 선택 <span className="text-xs text-gray-400">(지도를 클릭하세요)</span>
          </label>
          <GoogleMapsProvider>
            <PlaceMapPicker
              lat={form.lat || undefined}
              lng={form.lng || undefined}
              onSelect={handleMapSelect}
              className="h-56 sm:h-64"
            />
          </GoogleMapsProvider>
          {form.lat !== 0 && (
            <p className="mt-1 text-xs text-gray-400">
              선택된 좌표: {form.lat.toFixed(5)}, {form.lng.toFixed(5)}
            </p>
          )}
        </div>

        <Input label="장소명" name="name" value={form.name} onChange={handleChange} placeholder="예: 시부야 스크램블 교차로" required fullWidth />

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">설명</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="장소에 대한 메모나 후기"
            rows={2}
            className="w-full rounded-lg border border-gray-300 px-4 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
          />
        </div>

        {/* 카테고리 */}
        <div>
          <label className="mb-2 block text-sm font-medium text-gray-700 dark:text-gray-300">카테고리</label>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setForm((prev) => ({ ...prev, category: cat }))}
                className={`rounded-full px-3 py-1.5 text-xs font-medium transition-all ${
                  form.category === cat
                    ? 'bg-gradient-to-r from-blue-500 to-violet-500 text-white shadow-sm'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-gray-700 dark:text-gray-300'
                }`}
              >
                {PLACE_CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* 시간 & 비용 */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <Input label="시작 시간" name="startTime" type="time" value={form.startTime} onChange={handleChange} fullWidth />
          <Input label="종료 시간" name="endTime" type="time" value={form.endTime} onChange={handleChange} fullWidth />
          <Input label="비용" name="cost" type="number" value={form.cost} onChange={handleChange} placeholder="0" fullWidth />
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700 dark:text-gray-300">통화</label>
            <select
              name="currency"
              value={form.currency}
              onChange={handleChange}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"
            >
              <option value="KRW">KRW</option>
              <option value="USD">USD</option>
              <option value="JPY">JPY</option>
              <option value="EUR">EUR</option>
              <option value="THB">THB</option>
              <option value="GBP">GBP</option>
            </select>
          </div>
        </div>

        {/* 저장 버튼 */}
        <div className="flex gap-3 pt-2">
          <Button variant="outline" onClick={onClose} fullWidth>취소</Button>
          <Button onClick={handleSave} fullWidth>{initialData ? '수정' : '추가'}</Button>
        </div>
      </div>
    </Modal>
  );
}
