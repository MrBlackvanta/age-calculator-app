import { describe, expect, it } from "vite-plus/test";
import { calculateAge } from "./age";
import type { CalendarDate } from "./calendar";

function date(text: string): CalendarDate {
  const [day, month, year] = text.split("/").map(Number);
  return { day: day!, month: month!, year: year! };
}

function ageOn(birth: string, today: string) {
  const { years, months, days } = calculateAge(date(birth), date(today));
  return [years, months, days];
}

describe("calculateAge", () => {
  it.each([
    ["the date in the design", "24/09/1984", "19/01/2023", [38, 3, 26]],
    ["someone born today", "26/12/2026", "26/12/2026", [0, 0, 0]],
    ["the day before a birthday", "27/12/1990", "26/12/2026", [35, 11, 29]],
    ["a birthday", "26/12/1990", "26/12/2026", [36, 0, 0]],
    ["the day after a birthday", "25/12/1990", "26/12/2026", [36, 0, 1]],
    ["the oldest year on offer", "01/01/1000", "26/12/2026", [1026, 11, 25]],
  ])("counts %s", (_, birth, today, age) => {
    expect(ageOn(birth, today)).toEqual(age);
  });

  it.each([
    ["31/01/2023", "28/02/2023", [0, 1, 0]],
    ["31/01/2023", "01/03/2023", [0, 1, 1]],
    ["31/01/2024", "01/03/2024", [0, 1, 1]],
    ["31/03/2023", "30/04/2023", [0, 1, 0]],
    ["31/12/2025", "26/12/2026", [0, 11, 26]],
  ])(
    "ends a month that is too short on its last day: %s to %s",
    (birth, today, age) => {
      expect(ageOn(birth, today)).toEqual(age);
    },
  );

  it.each([
    ["28/02/2023", [23, 0, 0]],
    ["01/03/2023", [23, 0, 1]],
    ["28/02/2024", [23, 11, 30]],
    ["29/02/2024", [24, 0, 0]],
  ])("gives a leap day a birthday every year: on %s", (today, age) => {
    expect(ageOn("29/02/2000", today)).toEqual(age);
  });
});
