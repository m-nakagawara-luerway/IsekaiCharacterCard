'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getTypeById } from '@/lib/fixedTypes';
import { ShareCard } from '@/components/ShareCard';
import { PrimaryButton } from '@/components/PrimaryButton';

export default function SharePage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);

  const typeIdParam = searchParams.get('typeId');
  const typeId = typeIdParam ? parseInt(typeIdParam) : 1;
  const characterType = getTypeById(typeId);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || !characterType) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 text-slate-900">友達の転生キャラクター</h1>
          <p className="text-slate-600">あなたも診断してみませんか?</p>
        </div>

        <div className="max-w-md mx-auto mb-8">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm mb-6">
            <ShareCard characterType={characterType} />
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm mb-6">
            <h2 className="text-2xl font-bold mb-4 text-slate-900" style={{ color: characterType.accentColor }}>
              {characterType.typeName}
            </h2>
            <p className="text-xl text-slate-800 mb-2">{characterType.nickname}</p>
            <p className="text-slate-600">{characterType.oneLiner}</p>
          </div>

          <PrimaryButton onClick={() => router.push('/')}>
            あなたも診断する
          </PrimaryButton>
        </div>
      </div>
    </div>
  );
}
