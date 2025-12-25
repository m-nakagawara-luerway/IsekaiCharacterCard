'use client';

import { forwardRef } from 'react';
import { CharacterType } from '@/lib/fixedTypes';
import Image from 'next/image';

interface ShareCardProps {
  characterType: CharacterType;
}

export const ShareCard = forwardRef<HTMLDivElement, ShareCardProps>(
  ({ characterType }, ref) => {
    return (
      <div
        ref={ref}
        className="relative w-full bg-white rounded-2xl overflow-hidden shadow-lg border border-slate-200"
        style={{ aspectRatio: '9/16' }}
      >
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              background: `radial-gradient(circle at 30% 50%, ${characterType.accentColor}, transparent 70%)`
            }}
          />
        </div>

        <div className="relative h-full flex flex-col p-8">
          <div className="flex-shrink-0 mb-4">
            <div className="inline-block px-4 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
              {characterType.archetypeLabel}
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-full max-w-[300px] aspect-square">
              <Image
                src={characterType.characterImageUrl}
                alt={characterType.typeName}
                fill
                className="object-contain drop-shadow-lg"
                priority
              />
            </div>
          </div>

          <div className="flex-shrink-0 space-y-4">
            <div>
              <h2
                className="text-4xl font-bold mb-2"
                style={{ color: characterType.accentColor }}
              >
                {characterType.typeName}
              </h2>
              <p className="text-xl text-slate-800 font-medium">
                {characterType.nickname}
              </p>
            </div>

            <p className="text-base text-slate-600 leading-relaxed">
              {characterType.oneLiner}
            </p>

            <div className="pt-4 mt-4 border-t border-slate-200">
              <p className="text-xs text-slate-500 text-center">
                異世界転生診断 | isekai-persona.example
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }
);

ShareCard.displayName = 'ShareCard';
