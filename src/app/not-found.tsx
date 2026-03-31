import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center">
      <span className="text-6xl">🧭</span>
      <h1 className="mt-4 text-4xl font-bold">404</h1>
      <p className="mt-2 text-gray-600 dark:text-gray-400">길을 잃으셨군요! 페이지를 찾을 수 없습니다.</p>
      <Link href="/" className="mt-4 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700">
        지도로 돌아가기
      </Link>
    </div>
  );
}
