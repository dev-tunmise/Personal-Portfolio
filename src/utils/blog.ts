export const readingTime = (text: string) => Math.max(1, Math.round(text.trim().split(/\s+/).length / 220));
export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
