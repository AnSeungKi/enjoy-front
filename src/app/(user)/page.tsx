import type { Metadata } from 'next';
import HomePageClient from './HomePageClient';

export const metadata: Metadata = {
  title: '세계 여행 지도 | Enjoy Travel',
  description: '전 세계 여행자들이 공유한 여행 일정을 지도에서 탐색해보세요.',
};

export default function HomePage() {
  return <HomePageClient />;
}
