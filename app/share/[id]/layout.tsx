import { Metadata } from 'next';

interface Props {
  params: { id: string };
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return {
    title: '異世界転生診断の結果',
    description: 'あなたも診断してみませんか?',
    openGraph: {
      title: '異世界転生診断の結果',
      description: 'あなたも診断してみませんか?',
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
      title: '異世界転生診断の結果',
      description: 'あなたも診断してみませんか?',
      images: ['/api/og'],
    },
  };
}

export default function ShareLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
