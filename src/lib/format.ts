const dateFmt = new Intl.DateTimeFormat('en-US', { month: 'long', day: 'numeric', year: 'numeric' });
const weekdayFmt = new Intl.DateTimeFormat('en-US', { weekday: 'long' });
const timeFmt = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit' });
const monthShort = new Intl.DateTimeFormat('en-US', { month: 'short' });

const dateOnlyFmt = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  day: 'numeric',
  year: 'numeric',
  timeZone: 'UTC',
});

/**
 * A date-only string ("2026-09-18") parses as UTC midnight, which renders as
 * the previous day for anyone behind UTC, so those are formatted in UTC.
 * Full timestamps keep the reader's own timezone.
 */
export const formatDate = (iso: string) =>
  (/^\d{4}-\d{2}-\d{2}$/.test(iso) ? dateOnlyFmt : dateFmt).format(new Date(iso));

export function eventDateParts(iso: string) {
  const d = new Date(iso);
  return {
    month: monthShort.format(d),
    day: d.getDate(),
    weekday: weekdayFmt.format(d),
    time: timeFmt.format(d),
    full: dateFmt.format(d),
  };
}

export const padEpisode = (n: number) => String(n).padStart(2, '0');
