import { daysBetween, daysInMonth, type CalendarDate } from "./calendar";

export type DateEntry = { day: string; month: string; year: string };

export function parseBirthDate(
  entry: DateEntry,
  today: CalendarDate,
): CalendarDate | null {
  const isDate =
    /^\d{1,2}$/.test(entry.day) &&
    /^\d{1,2}$/.test(entry.month) &&
    /^[1-9]\d{3}$/.test(entry.year);
  if (!isDate) return null;

  const birth = {
    year: Number(entry.year),
    month: Number(entry.month),
    day: Number(entry.day),
  };
  const isOnCalendar =
    birth.month >= 1 &&
    birth.month <= 12 &&
    birth.day >= 1 &&
    birth.day <= daysInMonth(birth.year, birth.month);
  const isBorn = daysBetween(birth, today) >= 0;

  return isOnCalendar && isBorn ? birth : null;
}
