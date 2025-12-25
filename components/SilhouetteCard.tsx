'use client';

import { forwardRef } from 'react';

interface SilhouetteCardProps {
  typeName: string;
  archetypeLabel: string;
  accentColor: string;
}

export const SilhouetteCard = forwardRef<HTMLDivElement, SilhouetteCardProps>(
  ({ typeName, archetypeLabel, accentColor }, ref) => {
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
              background: `radial-gradient(circle at 30% 50%, ${accentColor}, transparent 70%)`
            }}
          />
        </div>

        <div className="relative h-full flex flex-col p-8">
          <div className="flex-shrink-0 mb-4">
            <div className="inline-block px-4 py-1 rounded-full text-xs font-semibold bg-slate-100 text-slate-700">
              {archetypeLabel}
            </div>
          </div>

          <div className="flex-1 flex items-center justify-center">
            <div className="relative w-full max-w-[300px] aspect-square flex items-center justify-center">
              <div className="absolute inset-0 bg-slate-100 rounded-2xl" />
              <div className="relative z-10">
                <svg
                  width="200"
                  height="200"
                  viewBox="0 0 200 200"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M100 20C80 20 70 30 70 50C70 60 75 65 80 70C75 75 70 80 70 90L70 130C70 140 75 145 80 150L80 180L120 180L120 150C125 145 130 140 130 130L130 90C130 80 125 75 120 70C125 65 130 60 130 50C130 30 120 20 100 20Z"
                    fill="url(#silhouette-gradient)"
                    opacity="0.3"
                  />
                  <defs>
                    <linearGradient id="silhouette-gradient" x1="70" y1="20" x2="130" y2="180">
                      <stop offset="0%" stopColor={accentColor} stopOpacity="0.5" />
                      <stop offset="100%" stopColor={accentColor} stopOpacity="0.2" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <svg
                    className="w-16 h-16"
                    fill="none"
                    stroke={accentColor}
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-shrink-0 space-y-4">
            <div>
              <h2
                className="text-4xl font-bold mb-2"
                style={{ color: accentColor }}
              >
                {typeName}
              </h2>
              <p className="text-xl text-slate-800 font-medium">
                ???
              </p>
            </div>

            <p className="text-base text-slate-600 leading-relaxed">
              キャラクターカードを解放して、あなたの二つ名と詳細を確認しましょう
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

SilhouetteCard.displayName = 'SilhouetteCard';
