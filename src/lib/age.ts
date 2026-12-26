import { addMonths, daysBetween, type CalendarDate } from "./calendar";

export type Age = { years: number; months: number; days: number };

export function calculateAge(birth: CalendarDate, today: CalendarDate): Age {
  const monthsApart =
    (today.year - birth.year) * 12 + today.month - birth.month;
  const isLastMonthOver =
    daysBetween(addMonths(birth, monthsApart), today) >= 0;
  const wholeMonths = isLastMonthOver ? monthsApart : monthsApart - 1;

  return {
    years: Math.floor(wholeMonths / 12),
    months: wholeMonths % 12,
    days: daysBetween(addMonths(birth, wholeMonths), today),
  };
}
