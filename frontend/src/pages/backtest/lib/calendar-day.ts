const day = new Intl.DateTimeFormat('ru-RU', {
  timeZone: 'UTC',
  day: '2-digit',
  month: '2-digit',
  year: 'numeric',
});

// Format date-only labels verbatim, not as instants in the browser's timezone.
export const calendarDay = (value: string) =>
  day.format(Date.parse(value.length === 10 ? `${value}T00:00:00Z` : value));

export const formatCalendarInput = (iso: string) => iso.split('-').reverse().join('.');

export function parseCalendarDay(value: string) {
  const parts = /^(\d{2})\.(\d{2})\.(\d{4})$/.exec(value.trim());
  if (!parts) return undefined;
  const [, date, month, year] = parts;
  if (year === '0000') return undefined;
  const iso = `${year}-${month}-${date}`;
  const instant = new Date(`${iso}T00:00:00Z`);
  return Number.isFinite(+instant) && instant.toISOString().slice(0, 10) === iso ? iso : undefined;
}
