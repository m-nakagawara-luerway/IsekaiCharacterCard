'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { getPurchasedResults } from '@/lib/storage';
import { Home, User } from 'lucide-react';

export function Header() {
  const router = useRouter();
  const pathname = usePathname();
  const [purchasedCount, setPurchasedCount] = useState(0);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setPurchasedCount(getPurchasedResults().length);

    const handleStorageChange = () => {
      setPurchasedCount(getPurchasedResults().length);
    };

    window.addEventListener('purchasedResultsChanged', handleStorageChange);

    return () => {
      window.removeEventListener('purchasedResultsChanged', handleStorageChange);
    };
  }, []);

  const isSharePage = pathname?.startsWith('/share/');

  if (!mounted || isSharePage) {
    return null;
  }

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/95 backdrop-blur-sm shadow-sm">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <button
            onClick={() => router.push('/')}
            className="text-xl font-bold text-blue-800 hover:text-blue-900 transition-colors"
          >
            異世界転生診断
          </button>

          <nav className="flex items-center gap-2">
            <button
              onClick={() => router.push('/')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all ${
                pathname === '/'
                  ? 'bg-blue-50 text-blue-800'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">ホーム</span>
            </button>

            <button
              onClick={() => router.push('/mypage')}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all relative ${
                pathname === '/mypage'
                  ? 'bg-blue-50 text-blue-800'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
              }`}
            >
              <User className="w-4 h-4" />
              <span className="hidden sm:inline">マイページ</span>
              {purchasedCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-blue-800 text-white text-xs font-bold rounded-full flex items-center justify-center">
                  {purchasedCount}
                </span>
              )}
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
}
