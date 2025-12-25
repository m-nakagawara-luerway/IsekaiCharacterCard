import { toPng } from 'html-to-image';

export async function saveCardAsPng(node: HTMLElement, filename: string): Promise<void> {
  try {
    const dataUrl = await toPng(node, {
      cacheBust: true,
      pixelRatio: 2,
      width: 1080,
      height: 1920,
    });

    const link = document.createElement('a');
    link.download = filename;
    link.href = dataUrl;
    link.click();
  } catch (error) {
    console.error('Failed to save card:', error);
    throw new Error('画像の保存に失敗しました');
  }
}
