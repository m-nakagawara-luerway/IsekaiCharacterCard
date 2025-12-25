import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const typeId = searchParams.get('typeId') || '1';

  const svg = `
    <svg width="1200" height="630" viewBox="0 0 1200 630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style="stop-color:#0f172a;stop-opacity:1" />
          <stop offset="50%" style="stop-color:#1e293b;stop-opacity:1" />
          <stop offset="100%" style="stop-color:#0f172a;stop-opacity:1" />
        </linearGradient>
        <radialGradient id="accent">
          <stop offset="0%" style="stop-color:#8b5cf6;stop-opacity:0.4" />
          <stop offset="100%" style="stop-color:transparent;stop-opacity:0" />
        </radialGradient>
      </defs>

      <rect width="1200" height="630" fill="url(#bg)"/>
      <ellipse cx="360" cy="315" rx="400" ry="400" fill="url(#accent)"/>

      <text x="60" y="120" font-family="sans-serif" font-size="32" fill="rgba(255, 255, 255, 0.7)">
        異世界転生診断
      </text>

      <text x="60" y="220" font-family="sans-serif" font-size="72" font-weight="bold" fill="#8b5cf6">
        あなたの転生タイプ
      </text>

      <text x="60" y="300" font-family="sans-serif" font-size="40" font-weight="600" fill="rgba(255, 255, 255, 0.9)">
        診断結果を見る
      </text>

      <text x="60" y="360" font-family="sans-serif" font-size="28" fill="rgba(255, 255, 255, 0.7)">
        10の質問であなたにぴったりの
      </text>
      <text x="60" y="400" font-family="sans-serif" font-size="28" fill="rgba(255, 255, 255, 0.7)">
        キャラクターを診断
      </text>

      <text x="60" y="570" font-family="sans-serif" font-size="24" fill="rgba(255, 255, 255, 0.5)">
        isekai-persona.example
      </text>

      <rect x="800" y="115" width="340" height="400" rx="32" fill="rgba(255, 255, 255, 0.05)" stroke="rgba(255, 255, 255, 0.1)" stroke-width="2"/>
      <text x="970" y="330" font-family="sans-serif" font-size="80" text-anchor="middle" opacity="0.3">✨</text>
    </svg>
  `;

  return new NextResponse(svg, {
    headers: {
      'Content-Type': 'image/svg+xml',
      'Cache-Control': 'public, max-age=31536000, immutable',
    },
  });
}
