export function buildShareUrl(id: string, typeId?: number): string {
  if (typeof window === 'undefined') return '';
  const base = `${window.location.origin}/share/${id}`;
  return typeId ? `${base}?typeId=${typeId}` : base;
}

export async function copyToClipboard(text: string): Promise<void> {
  if (typeof window === 'undefined') return;
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    const textArea = document.createElement('textarea');
    textArea.value = text;
    textArea.style.position = 'fixed';
    textArea.style.left = '-999999px';
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
  }
}

export function openExternal(url: string): void {
  if (typeof window === 'undefined') return;
  window.open(url, '_blank', 'noopener,noreferrer');
}

export interface ShareToXParams {
  text: string;
  url: string;
  hashtags?: string[];
}

export function shareToX({ text, url, hashtags = [] }: ShareToXParams): void {
  const hashtagStr = hashtags.length > 0 ? `&hashtags=${hashtags.join(',')}` : '';
  const intentUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}${hashtagStr}`;
  openExternal(intentUrl);
}

export function mockLineShare(url: string): void {
  copyToClipboard(url);
  alert('リンクをコピーしました。LINEで共有してください。\n（本番環境ではLIFF SDKを使用します）');
}
