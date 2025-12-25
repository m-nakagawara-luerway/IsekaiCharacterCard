'use client';

import { useEffect, useState, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { getTypeById } from '@/lib/fixedTypes';
import { isPurchased } from '@/lib/storage';
import { ShareCard } from '@/components/ShareCard';
import { Tabs } from '@/components/Tabs';
import { PrimaryButton } from '@/components/PrimaryButton';
import { SecondaryButton } from '@/components/SecondaryButton';
import { saveCardAsPng } from '@/lib/saveCard';
import { buildShareUrl, copyToClipboard, shareToX, mockLineShare } from '@/lib/share';
import { Download, Link as LinkIcon, Share2 } from 'lucide-react';
import { toast } from 'sonner';

export default function PaidResultPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const cardRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const id = searchParams.get('id');
  const typeId = parseInt(searchParams.get('typeId') || '1');
  const characterType = getTypeById(typeId);

  useEffect(() => {
    setMounted(true);
    if (id && !isPurchased(id)) {
      router.push(`/result/free?id=${id}&typeId=${typeId}`);
    }
  }, [id, typeId, router]);

  if (!mounted || !characterType || !id) {
    return null;
  }

  const shareUrl = buildShareUrl(id, typeId);

  const handleSaveImage = async () => {
    if (!cardRef.current) return;
    setIsSaving(true);
    try {
      await saveCardAsPng(cardRef.current, `${characterType.typeName}-card.png`);
      toast.success('画像を保存しました');
    } catch (error) {
      toast.error('画像の保存に失敗しました');
    } finally {
      setIsSaving(false);
    }
  };

  const handleCopyLink = async () => {
    try {
      await copyToClipboard(shareUrl);
      toast.success('リンクをコピーしました');
    } catch (error) {
      toast.error('コピーに失敗しました');
    }
  };

  const handleShareX = () => {
    shareToX({
      text: `私の転生タイプは「${characterType.typeName}」でした！`,
      url: shareUrl,
      hashtags: ['異世界転生診断']
    });
  };

  const handleShareLine = () => {
    mockLineShare(shareUrl);
  };

  const tabs = [
    {
      id: 'card',
      label: 'カード',
      content: (
        <div>
          <div className="mb-6">
            <ShareCard ref={cardRef} characterType={characterType} />
          </div>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <PrimaryButton onClick={handleSaveImage} disabled={isSaving} className="text-base py-3">
              <Download className="w-5 h-5 inline mr-2" />
              画像を保存
            </PrimaryButton>
            <SecondaryButton onClick={handleCopyLink} className="text-base py-3">
              <LinkIcon className="w-5 h-5 inline mr-2" />
              リンクをコピー
            </SecondaryButton>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <SecondaryButton onClick={handleShareLine} className="text-base py-3">
              <Share2 className="w-5 h-5 inline mr-2" />
              LINEで送る
            </SecondaryButton>
            <SecondaryButton onClick={handleShareX} className="text-base py-3">
              <Share2 className="w-5 h-5 inline mr-2" />
              Xで共有
            </SecondaryButton>
          </div>
        </div>
      )
    },
    {
      id: 'detail',
      label: '詳細',
      content: (
        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-bold mb-2 text-slate-900" style={{ color: characterType.accentColor }}>
              {characterType.typeName}
            </h3>
            <p className="text-2xl font-medium text-slate-800 mb-4">
              {characterType.nickname}
            </p>
            <p className="text-lg text-slate-600 mb-6 italic">
              「{characterType.oneLiner}」
            </p>
          </div>

          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <h4 className="font-bold mb-3 text-slate-900">概要</h4>
            <p className="text-slate-600 leading-relaxed">{characterType.shortDesc}</p>
          </div>

          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <h4 className="font-bold mb-3 text-slate-900">詳細分析</h4>
            <div className="text-slate-600 leading-relaxed whitespace-pre-line">
              {characterType.longDesc}
            </div>
          </div>

          <div className="bg-slate-50 rounded-xl p-6 border border-slate-200">
            <h4 className="font-bold mb-3 text-slate-900">タイプ特性</h4>
            <div className="flex items-center gap-3">
              <div
                className="w-12 h-12 rounded-lg"
                style={{ backgroundColor: characterType.accentColor }}
              />
              <div>
                <p className="text-sm text-slate-500">アーキタイプ</p>
                <p className="font-medium text-slate-900">{characterType.archetypeLabel}</p>
              </div>
            </div>
          </div>
        </div>
      )
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-6 py-12">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold mb-2 text-slate-900">あなたの転生キャラクター</h1>
          <p className="text-slate-600">カードを保存して、友達にシェアしよう</p>
        </div>

        <div className="max-w-md mx-auto mb-8">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <Tabs tabs={tabs} defaultTab="card" />
          </div>
        </div>

        <div className="max-w-md mx-auto">
          <SecondaryButton onClick={() => router.push('/mypage')}>
            マイページへ
          </SecondaryButton>
        </div>
      </div>
    </div>
  );
}
