'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

const navItems = [
  { href: '/', label: '지도', icon: '🗺️' },
  { href: '/explore', label: '탐색', icon: '🔍' },
  { href: '/trips', label: '내 여행', icon: '✈️' },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass shadow-sm'
          : 'bg-white/60 backdrop-blur-sm dark:bg-gray-950/60'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:h-16 sm:px-6 lg:px-8">
        {/* 로고 */}
        <Link href="/" className="group flex items-center gap-2.5">
          <span className="text-2xl transition-transform duration-300 group-hover:rotate-12">✈️</span>
          <span className="text-lg font-extrabold tracking-tight">
            <span className="text-gradient">Enjoy</span>
            <span className="ml-1 text-gray-700 dark:text-gray-200">Travel</span>
          </span>
        </Link>

        {/* 데스크톱 네비게이션 */}
        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const isActive = item.href === '/' ? pathname === '/' : pathname.startsWith(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-blue-50 text-blue-700 shadow-sm dark:bg-blue-700/20 dark:text-blue-300'
                    : 'text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-100'
                }`}
              >
                <span className="mr-1.5">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* 우측 버튼 */}
        <div className="flex items-center gap-3">
          <Link href="/trips/new" className="hidden sm:block">
            <button className="group relative overflow-hidden rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 px-5 py-2.5 text-sm font-semibold text-white shadow-md transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/25">
              <span className="relative z-10 flex items-center gap-1.5">
                <svg className="h-4 w-4 transition-transform duration-300 group-hover:rotate-90" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                여행 만들기
              </span>
            </button>
          </Link>

          {/* 모바일 햄버거 - 애니메이션 아이콘 */}
          <button
            className="flex h-10 w-10 items-center justify-center rounded-xl transition-colors hover:bg-gray-100 md:hidden dark:hover:bg-gray-800"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="메뉴"
          >
            <div className="relative h-5 w-5">
              <span className={`absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${menuOpen ? 'top-2.5 rotate-45' : 'top-1'}`} />
              <span className={`absolute left-0 top-2.5 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${menuOpen ? 'opacity-0' : 'opacity-100'}`} />
              <span className={`absolute left-0 block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ${menuOpen ? 'top-2.5 -rotate-45' : 'top-4'}`} />
            </div>
          </button>
        </div>
      </div>

      {/* 모바일 메뉴 - 슬라이드 다운 */}
      <div
        className={`overflow-hidden transition-all duration-300 md:hidden ${
          menuOpen ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <nav className="border-t border-gray-200/50 px-4 py-3 dark:border-gray-800/50">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-colors hover:bg-gray-100 dark:hover:bg-gray-800"
              onClick={() => setMenuOpen(false)}
            >
              <span>{item.icon}</span>
              {item.label}
            </Link>
          ))}
          <div className="mt-2 px-4">
            <Link href="/trips/new" onClick={() => setMenuOpen(false)}>
              <button className="w-full rounded-xl bg-gradient-to-r from-blue-500 to-violet-500 py-2.5 text-sm font-semibold text-white">
                + 여행 만들기
              </button>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}
