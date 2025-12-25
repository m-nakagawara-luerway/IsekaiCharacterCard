'use client';

import { useEffect, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getTypeById } from '@/lib/fixedTypes';
import { addPurchasedResult } from '@/lib/storage';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SecondaryButton } from '@/components/SecondaryButton';
import { CreditCard, Shield, Lock } from 'lucide-react';

export default function CheckoutPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [isProcessing, setIsProcessing] = useState(false);
  const [mounted, setMounted] = useState(false);

  const id = searchParams.get('id');
  const typeId = parseInt(searchParams.get('typeId') || '1');
  const characterType = getTypeById(typeId);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handlePurchase = async () => {
    if (!id) return;

    setIsProcessing(true);

    await new Promise(resolve => setTimeout(resolve, 1500));

    addPurchasedResult({
      id,
      typeId,
      purchasedAt: new Date().toISOString()
    });

    router.push(`/result/paid?id=${id}&typeId=${typeId}`);
  };

  if (!mounted || !characterType) {
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 text-slate-900">購入確認</h1>
          <p className="text-slate-600">キャラクターカードを解放します</p>
        </div>

        <div className="max-w-md mx-auto">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm mb-6">
            <h2 className="text-xl font-bold mb-4 text-slate-900">購入内容</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-slate-600">キャラクタータイプ</span>
                <span className="font-semibold" style={{ color: characterType.accentColor }}>
                  {characterType.typeName}
                </span>
              </div>
              <div className="border-t border-slate-200 pt-3 flex justify-between items-center">
                <span className="text-lg font-bold text-slate-900">合計</span>
                <span className="text-2xl font-bold text-blue-800">¥500</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm mb-6">
            <h3 className="font-bold mb-4 flex items-center gap-2 text-slate-900">
              <Lock className="w-5 h-5 text-blue-800" />
              解放される機能
            </h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-800 mt-2 flex-shrink-0" />
                <span className="text-slate-600">あなた専用のキャラクターイラスト</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-800 mt-2 flex-shrink-0" />
                <span className="text-slate-600">二つ名と詳細な性格分析</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-800 mt-2 flex-shrink-0" />
                <span className="text-slate-600">高画質カード画像のダウンロード</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-800 mt-2 flex-shrink-0" />
                <span className="text-slate-600">SNSシェア機能（X, LINE）</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-800 mt-2 flex-shrink-0" />
                <span className="text-slate-600">マイページで永久保存</span>
              </li>
            </ul>
          </div>

          <div className="bg-emerald-50 rounded-2xl p-4 border border-emerald-200 mb-6">
            <div className="flex items-center gap-3 text-sm">
              <Shield className="w-5 h-5 text-emerald-600 flex-shrink-0" />
              <div className="text-slate-700">
                <p className="font-semibold mb-1">安全な決済</p>
                <p className="text-xs text-slate-600">
                  このデモでは実際の課金は発生しません
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <PrimaryButton onClick={handlePurchase} isLoading={isProcessing}>
              {isProcessing ? '処理中...' : '購入を確定する'}
            </PrimaryButton>
            <SecondaryButton onClick={() => router.back()} disabled={isProcessing}>
              キャンセル
            </SecondaryButton>
          </div>
        </div>
      </div>
    </div>
  );
}
