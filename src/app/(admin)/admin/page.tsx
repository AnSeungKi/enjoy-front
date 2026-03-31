import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '관리자 대시보드',
};

const stats = [
  { title: '총 사용자', value: '1,234', change: '+12%', icon: '👥' },
  { title: '공유 여행', value: '567', change: '+8%', icon: '🗺️' },
  { title: '오늘 방문', value: '2,890', change: '+23%', icon: '👁️' },
  { title: '총 좋아요', value: '12,345', change: '+5%', icon: '❤️' },
];

export default function AdminDashboardPage() {
  return (
    <div>
      <h1 className="text-2xl font-bold md:text-3xl">대시보드</h1>
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.title} className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm dark:border-gray-700 dark:bg-gray-800 md:p-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-gray-500 dark:text-gray-400">{stat.title}</p>
              <span className="text-2xl">{stat.icon}</span>
            </div>
            <p className="mt-2 text-2xl font-bold md:text-3xl">{stat.value}</p>
            <p className={`mt-1 text-sm ${stat.change.startsWith('+') ? 'text-green-600' : 'text-red-600'}`}>
              {stat.change} 지난달 대비
            </p>
          </div>
        ))}
      </div>

      {/* 최근 활동 */}
      <div className="mt-8 rounded-xl border border-gray-200 bg-white p-4 dark:border-gray-700 dark:bg-gray-800 md:p-6">
        <h2 className="text-lg font-bold">최근 공유된 여행</h2>
        <div className="mt-4 space-y-3">
          {['도쿄 5일 완전정복', '파리 로맨틱 여행 7일', '방콕 3박 4일 가성비 여행'].map((title, i) => (
            <div key={i} className="flex items-center justify-between rounded-lg border border-gray-100 p-3 dark:border-gray-700">
              <span className="text-sm font-medium">{title}</span>
              <span className="text-xs text-gray-500">방금 전</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
