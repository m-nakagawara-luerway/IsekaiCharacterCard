import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { Toaster } from '@/components/ui/sonner';
import { Header } from '@/components/Header';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: '異世界転生診断 - あなたの転生キャラクターを診断',
  description: '10の質問であなたにぴったりの異世界転生キャラクターを診断。美麗なキャラクターカードを保存してSNSでシェアしよう。',
  openGraph: {
    title: '異世界転生診断',
    description: 'あなたの転生キャラクターを診断',
    images: [
      {
        url: '/api/og',
        width: 1200,
        height: 630,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: '異世界転生診断',
    description: 'あなたの転生キャラクターを診断',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ja">
      <body className={inter.className}>
        <Header />
        {children}
        <Toaster />
      </body>
    </html>
  );
}
