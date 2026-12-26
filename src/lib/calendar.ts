export type CalendarDate = { year: number; month: number; day: number };

const MS_PER_DAY = 86_400_000;

export function getToday(): CalendarDate {
  const now = new Date();

  return {
    year: now.getFullYear(),
    month: now.getMonth() + 1,
    day: now.getDate(),
  };
}

export function daysInMonth(year: number, month: number) {
  return new Date(Date.UTC(year, month, 0)).getUTCDate();
}

export function daysBetween(from: CalendarDate, to: CalendarDate) {
  const start = Date.UTC(from.year, from.month - 1, from.day);
  const end = Date.UTC(to.year, to.month - 1, to.day);

  return (end - start) / MS_PER_DAY;
}

export function addMonths(date: CalendarDate, count: number): CalendarDate {
  const months = date.year * 12 + date.month - 1 + count;
  const year = Math.floor(months / 12);
  const month = (months % 12) + 1;

  return { year, month, day: Math.min(date.day, daysInMonth(year, month)) };
}
