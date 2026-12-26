import { describe, expect, it } from "vite-plus/test";
import { parseBirthDate } from "./birth-date";

const TODAY = { year: 2026, month: 12, day: 26 };

function parse(text: string) {
  const [day, month, year] = text.split("/");
  return parseBirthDate({ day: day!, month: month!, year: year! }, TODAY);
}

describe("parseBirthDate", () => {
  it.each([
    ["24/09/1984", { day: 24, month: 9, year: 1984 }],
    ["4/9/1984", { day: 4, month: 9, year: 1984 }],
    ["29/02/2024", { day: 29, month: 2, year: 2024 }],
    ["29/02/2000", { day: 29, month: 2, year: 2000 }],
    ["01/01/1000", { day: 1, month: 1, year: 1000 }],
    ["26/12/2026", { day: 26, month: 12, year: 2026 }],
  ])("reads %s", (text, date) => {
    expect(parse(text)).toEqual(date);
  });

  it.each([
    ["an empty form", "//"],
    ["a missing day", "/09/1984"],
    ["day zero", "00/09/1984"],
    ["day 32", "32/01/1984"],
    ["month zero", "24/00/1984"],
    ["month 13", "24/13/1984"],
    ["a day April does not have", "31/04/1991"],
    ["a leap day in a common year", "29/02/2023"],
    ["a leap day in 1900", "29/02/1900"],
    ["tomorrow", "27/12/2026"],
    ["a year still being typed", "24/09/198"],
    ["a year before 1000", "24/09/0984"],
    ["letters", "ab/09/1984"],
    ["a sign", "-4/09/1984"],
    ["an exponent", "24/09/1e33"],
  ])("refuses %s", (_, text) => {
    expect(parse(text)).toBeNull();
  });
});
