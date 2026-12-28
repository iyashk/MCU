/** Whole days from today until an ISO date, never negative. */
export function daysUntil(iso: string): number {
  const [y, m, d] = iso.split('-').map(Number);
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.max(0, Math.round((Date.UTC(y, m - 1, d) - today) / 864e5));
}

export const fmtLong = (d: Date) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });

/** When you would finish at a given pace. */
export const finishDate = (minutes: number, hoursPerWeek: number) => new Date(Date.now() + (minutes / 60 / hoursPerWeek) * 7 * 864e5);
