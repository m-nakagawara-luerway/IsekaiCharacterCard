'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getTypeById } from '@/lib/fixedTypes';
import { SilhouetteCard } from '@/components/SilhouetteCard';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SecondaryButton } from '@/components/SecondaryButton';
import { Lock } from 'lucide-react';

export default function FreeResultPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);

  const id = searchParams.get('id');
  const typeId = parseInt(searchParams.get('typeId') || '1');
  const characterType = getTypeById(typeId);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !characterType) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_50%,#8b5cf640,transparent_70%)]" />
      </div>

      <div className="relative">
        <div className="container mx-auto px-6 py-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold mb-2">診断結果</h1>
            <p className="text-white/70">あなたの転生タイプが判明しました</p>
          </div>

          <div className="max-w-md mx-auto mb-8">
            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 border border-white/10 mb-6">
              <SilhouetteCard
                typeName={characterType.typeName}
                archetypeLabel={characterType.archetypeLabel}
                accentColor={characterType.accentColor}
              />
            </div>

            <div className="bg-white/5 backdrop-blur-sm rounded-3xl p-6 border border-white/10 mb-6">
              <h2 className="text-2xl font-bold mb-3" style={{ color: characterType.accentColor }}>
                {characterType.typeName}
              </h2>
              <p className="text-xl font-medium mb-4 text-white/90">
                {characterType.nickname}
              </p>
              <p className="text-white/70 mb-4">{characterType.shortDesc}</p>
              <div className="flex items-start gap-3 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-2xl">
                <Lock className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
                <div className="text-sm text-yellow-100">
                  <p className="font-medium mb-1">キャラクターカードの解放で得られるもの:</p>
                  <ul className="list-disc list-inside space-y-1 text-yellow-100/80">
                    <li>キャラクターイラスト</li>
                    <li>詳細な性格分析</li>
                    <li>高画質カード画像の保存</li>
                    <li>SNSシェア機能</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <PrimaryButton onClick={() => router.push(`/checkout?id=${id}&typeId=${typeId}`)}>
                キャラクターカードを解放する（¥500）
              </PrimaryButton>
              <SecondaryButton onClick={() => router.push('/')}>
                ホームに戻る
              </SecondaryButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
