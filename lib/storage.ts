export interface PurchasedResult {
  id: string;
  typeId: number;
  purchasedAt: string;
}

export interface LastResult {
  id: string;
  typeId: number;
}

const PURCHASED_KEY = 'isekai_purchased_results';
const LAST_RESULT_KEY = 'isekai_last_result';

export function getPurchasedResults(): PurchasedResult[] {
  if (typeof window === 'undefined') return [];
  const data = localStorage.getItem(PURCHASED_KEY);
  return data ? JSON.parse(data) : [];
}

export function addPurchasedResult(result: PurchasedResult): void {
  if (typeof window === 'undefined') return;
  const results = getPurchasedResults();
  const exists = results.find(r => r.id === result.id);
  if (!exists) {
    results.push(result);
    localStorage.setItem(PURCHASED_KEY, JSON.stringify(results));
    window.dispatchEvent(new Event('purchasedResultsChanged'));
  }
}

export function isPurchased(id: string): boolean {
  const results = getPurchasedResults();
  return results.some(r => r.id === id);
}

export function getLastResult(): LastResult | null {
  if (typeof window === 'undefined') return null;
  const data = localStorage.getItem(LAST_RESULT_KEY);
  return data ? JSON.parse(data) : null;
}

export function setLastResult(result: LastResult): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(LAST_RESULT_KEY, JSON.stringify(result));
}

export function getPurchasedResultById(id: string): PurchasedResult | undefined {
  return getPurchasedResults().find(r => r.id === id);
}
