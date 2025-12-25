'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { getPurchasedResults } from '@/lib/storage';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SecondaryButton } from '@/components/SecondaryButton';
import { Sparkles, Scroll, Users, Share2 } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const [hasPurchased, setHasPurchased] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    setHasPurchased(getPurchasedResults().length > 0);

    const handleStorageChange = () => {
      setHasPurchased(getPurchasedResults().length > 0);
    };

    window.addEventListener('purchasedResultsChanged', handleStorageChange);

    return () => {
      window.removeEventListener('purchasedResultsChanged', handleStorageChange);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6 py-16">
        <header className="text-center mb-16">
          <h1 className="text-5xl md:text-6xl font-bold mb-4 text-slate-900">
            異世界転生診断
          </h1>
          <p className="text-xl text-slate-600">
            あなたが異世界で転生するキャラクターは?
          </p>
        </header>

        <div className="max-w-md mx-auto mb-20">
          <div className="bg-white rounded-2xl p-8 mb-8 border border-slate-200 shadow-sm">
            <div className="aspect-[9/16] bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl flex items-center justify-center mb-6">
              <Sparkles className="w-24 h-24 text-cyan-600" />
            </div>
            <p className="text-center text-slate-600 leading-relaxed">
              10の質問に答えて、あなただけの転生キャラクターを診断
            </p>
          </div>

          <div className="space-y-4">
            <PrimaryButton onClick={() => router.push('/quiz')}>
              無料で診断する
            </PrimaryButton>
            {mounted && hasPurchased && (
              <SecondaryButton onClick={() => router.push('/mypage')}>
                購入済みの結果を見る
              </SecondaryButton>
            )}
          </div>
        </div>

        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6 mb-16">
          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Scroll className="w-6 h-6 text-blue-800" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-900">10の質問で診断</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              あなたの性格や価値観から、最適なキャラクタータイプを診断します
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-cyan-700" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-900">60種類以上のタイプ</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              豊富なキャラクタータイプからあなたにぴったりの一人を発見
            </p>
          </div>

          <div className="bg-white rounded-xl p-6 border border-slate-200 shadow-sm">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
              <Share2 className="w-6 h-6 text-blue-800" />
            </div>
            <h3 className="text-lg font-bold mb-2 text-slate-900">画像保存・シェア</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              美麗なキャラクターカードを保存して、SNSでシェアできます
            </p>
          </div>
        </div>

        <div className="text-center">
          <p className="text-sm text-slate-500">
            診断結果は無料で確認できます<br />
            キャラクターカードの解放には ¥500 が必要です
          </p>
        </div>
      </div>
    </div>
  );
}
