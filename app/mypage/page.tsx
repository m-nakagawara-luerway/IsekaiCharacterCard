'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getPurchasedResults, PurchasedResult } from '@/lib/storage';
import { getTypeById } from '@/lib/fixedTypes';
import { SecondaryButton } from '@/components/SecondaryButton';
import { ChevronRight, Home } from 'lucide-react';

export default function MyPage() {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [results, setResults] = useState<PurchasedResult[]>([]);

  useEffect(() => {
    setMounted(true);
    setResults(getPurchasedResults());
  }, []);

  if (!mounted) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 text-slate-900">マイページ</h1>
          <p className="text-slate-600">購入済みのキャラクターカード</p>
        </div>

        <div className="max-w-2xl mx-auto">
          {results.length === 0 ? (
            <div className="bg-white rounded-2xl p-12 border border-slate-200 shadow-sm text-center mb-6">
              <p className="text-slate-600 mb-6">まだキャラクターカードを購入していません</p>
              <SecondaryButton onClick={() => router.push('/')}>
                <Home className="w-5 h-5 inline mr-2" />
                診断を始める
              </SecondaryButton>
            </div>
          ) : (
            <div className="space-y-4 mb-6">
              {results.map((result) => {
                const characterType = getTypeById(result.typeId);
                if (!characterType) return null;

                return (
                  <button
                    key={result.id}
                    onClick={() => router.push(`/result/paid?id=${result.id}&typeId=${result.typeId}`)}
                    className="w-full bg-white rounded-2xl p-6 border border-slate-200 shadow-sm hover:shadow-md hover:border-slate-300 transition-all text-left"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: characterType.accentColor }}
                          />
                          <span className="text-sm text-slate-500 font-medium">
                            {characterType.archetypeLabel}
                          </span>
                        </div>
                        <h3
                          className="text-2xl font-bold mb-1"
                          style={{ color: characterType.accentColor }}
                        >
                          {characterType.typeName}
                        </h3>
                        <p className="text-slate-700">{characterType.nickname}</p>
                        <p className="text-sm text-slate-500 mt-2">
                          購入日: {new Date(result.purchasedAt).toLocaleDateString('ja-JP')}
                        </p>
                      </div>
                      <ChevronRight className="w-6 h-6 text-slate-400" />
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          <SecondaryButton onClick={() => router.push('/')}>
            <Home className="w-5 h-5 inline mr-2" />
            ホームに戻る
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
}
