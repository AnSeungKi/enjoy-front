import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-gray-200/50 bg-gradient-to-b from-gray-50 to-gray-100 dark:border-gray-800/50 dark:from-gray-900 dark:to-gray-950">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">✈️</span>
              <span className="text-lg font-extrabold tracking-tight">
                <span className="text-gradient">Enjoy</span>
                <span className="ml-1">Travel</span>
              </span>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-500 dark:text-gray-400">
              전 세계 여행 일정을 공유하고<br />새로운 여행의 영감을 받아보세요.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">서비스</h4>
            <nav className="mt-4 flex flex-col gap-2.5 text-sm">
              <Link href="/" className="text-gray-600 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">🗺️ 세계 지도</Link>
              <Link href="/explore" className="text-gray-600 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">🔍 여행 탐색</Link>
              <Link href="/trips/new" className="text-gray-600 transition-colors hover:text-blue-600 dark:text-gray-400 dark:hover:text-blue-400">📝 여행 만들기</Link>
            </nav>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-400 dark:text-gray-500">안내</h4>
            <nav className="mt-4 flex flex-col gap-2.5 text-sm text-gray-600 dark:text-gray-400">
              <span>이용약관</span>
              <span>개인정보처리방침</span>
              <span>문의하기</span>
            </nav>
          </div>
        </div>

        <div className="mt-10 border-t border-gray-200/50 pt-6 dark:border-gray-800/50">
          <p className="text-center text-xs text-gray-400 dark:text-gray-500">
            &copy; {new Date().getFullYear()} Enjoy Travel. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
