export const SITE_NAME = 'Enjoy Travel';
export const SITE_DESCRIPTION = '전 세계 여행 일정을 공유하고 영감을 받아보세요.';

export const MAP_DEFAULT_CENTER = { lat: 35.9078, lng: 127.7669 }; // 대한민국 중심
export const MAP_DEFAULT_ZOOM = 3;
export const GOOGLE_MAPS_API_KEY = process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '';

export const PLACE_CATEGORY_LABELS: Record<string, string> = {
  accommodation: '숙소',
  restaurant: '맛집',
  attraction: '관광지',
  transport: '교통',
  shopping: '쇼핑',
  activity: '액티비티',
  other: '기타',
};

export const PLACE_CATEGORY_COLORS: Record<string, string> = {
  accommodation: 'bg-purple-500',
  restaurant: 'bg-orange-500',
  attraction: 'bg-blue-500',
  transport: 'bg-green-500',
  shopping: 'bg-pink-500',
  activity: 'bg-yellow-500',
  other: 'bg-gray-500',
};

export const BREAKPOINTS = {
  sm: '(min-width: 640px)',
  md: '(min-width: 768px)',
  lg: '(min-width: 1024px)',
  xl: '(min-width: 1280px)',
} as const;
