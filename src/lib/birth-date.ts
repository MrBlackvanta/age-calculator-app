import { daysBetween, daysInMonth, type CalendarDate } from "./calendar";

export const DATE_PARTS = ["day", "month", "year"] as const;

export type DatePart = (typeof DATE_PARTS)[number];
export type DateEntry = Record<DatePart, string>;
export type DateErrors = Partial<Record<DatePart | "date", string>>;

export const DATE_ERRORS = {
  empty: "This field is required",
  day: "Must be a valid day",
  month: "Must be a valid month",
  year: "Must be a valid year",
  date: "Must be a valid date",
  future: "Must be in the past",
} as const;

const FORMATS: Record<DatePart, RegExp> = {
  day: /^(0?[1-9]|[12]\d|3[01])$/,
  month: /^(0?[1-9]|1[0-2])$/,
  year: /^[1-9]\d{3}$/,
};

type BirthDateReading =
  | { birth: CalendarDate; errors: null }
  | { birth: null; errors: DateErrors };

function checkPart(part: DatePart, value: string, today: CalendarDate) {
  if (!value) return DATE_ERRORS.empty;
  if (!FORMATS[part].test(value)) return DATE_ERRORS[part];
  if (part === "year" && Number(value) > today.year) return DATE_ERRORS.future;
}

function checkDate(date: CalendarDate, today: CalendarDate) {
  if (date.day > daysInMonth(date.year, date.month)) return DATE_ERRORS.date;
  if (daysBetween(date, today) < 0) return DATE_ERRORS.future;
}

export function readBirthDate(
  entry: DateEntry,
  today: CalendarDate,
): BirthDateReading {
  const errors: DateErrors = {};

  for (const part of DATE_PARTS) {
    const error = checkPart(part, entry[part].trim(), today);
    if (error) errors[part] = error;
  }
  if (Object.keys(errors).length > 0) return { birth: null, errors };

  const birth = {
    year: Number(entry.year),
    month: Number(entry.month),
    day: Number(entry.day),
  };
  const dateError = checkDate(birth, today);

  return dateError
    ? { birth: null, errors: { date: dateError } }
    : { birth, errors: null };
}

export function invalidParts(errors: DateErrors | null) {
  return DATE_PARTS.filter((part) => errors?.date || errors?.[part]);
}
