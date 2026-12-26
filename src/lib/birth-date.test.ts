import { describe, expect, it } from "vite-plus/test";
import { invalidParts, readBirthDate } from "./birth-date";

const TODAY = { year: 2026, month: 12, day: 26 };

function read(text: string) {
  const [day, month, year] = text.split("/");
  return readBirthDate({ day: day!, month: month!, year: year! }, TODAY);
}

describe("readBirthDate", () => {
  it.each([
    ["24/09/1984", { day: 24, month: 9, year: 1984 }],
    ["4/9/1984", { day: 4, month: 9, year: 1984 }],
    [" 4/9 / 1984", { day: 4, month: 9, year: 1984 }],
    ["31/12/1999", { day: 31, month: 12, year: 1999 }],
    ["29/02/2024", { day: 29, month: 2, year: 2024 }],
    ["29/02/2000", { day: 29, month: 2, year: 2000 }],
    ["01/01/1000", { day: 1, month: 1, year: 1000 }],
    ["26/12/2026", { day: 26, month: 12, year: 2026 }],
  ])("accepts %s", (text, birth) => {
    expect(read(text)).toEqual({ birth, errors: null });
  });

  it.each([
    ["//", ["day", "month", "year"]],
    [" / / ", ["day", "month", "year"]],
    ["/09/1984", ["day"]],
    ["24//1984", ["month"]],
    ["24/09/", ["year"]],
  ])("requires every field: %s", (text, parts) => {
    const required = parts.map((part) => [part, "This field is required"]);

    expect(read(text).errors).toEqual(Object.fromEntries(required));
  });

  it.each([
    ["00/09/1984", { day: "Must be a valid day" }],
    ["32/01/1984", { day: "Must be a valid day" }],
    ["ab/09/1984", { day: "Must be a valid day" }],
    ["-4/09/1984", { day: "Must be a valid day" }],
    ["24/00/1984", { month: "Must be a valid month" }],
    ["24/13/1984", { month: "Must be a valid month" }],
    ["24/1./1984", { month: "Must be a valid month" }],
    ["24/09/198", { year: "Must be a valid year" }],
    ["24/09/0984", { year: "Must be a valid year" }],
    ["24/09/1e33", { year: "Must be a valid year" }],
    ["24/09/2027", { year: "Must be in the past" }],
  ])("points at the one field that is wrong: %s", (text, errors) => {
    expect(read(text)).toEqual({ birth: null, errors });
  });

  it("reports every wrong field at once, each with its own reason", () => {
    expect(read("98/14/2177").errors).toEqual({
      day: "Must be a valid day",
      month: "Must be a valid month",
      year: "Must be in the past",
    });
    expect(read("/14/198").errors).toEqual({
      day: "This field is required",
      month: "Must be a valid month",
      year: "Must be a valid year",
    });
  });

  it.each(["31/04/1991", "30/02/2024", "29/02/2023", "29/02/1900"])(
    "blames the whole date when each field is fine but %s does not exist",
    (text) => {
      expect(read(text).errors).toEqual({ date: "Must be a valid date" });
    },
  );

  it.each(["27/12/2026", "31/12/2026"])(
    "blames the whole date when %s is later this year",
    (text) => {
      expect(read(text).errors).toEqual({ date: "Must be in the past" });
    },
  );

  it("waits for each field to be right before judging the whole date", () => {
    expect(read("31/04/2177").errors).toEqual({ year: "Must be in the past" });
    expect(read("31/04/").errors).toEqual({ year: "This field is required" });
  });
});

describe("invalidParts", () => {
  it("lists the wrong fields in reading order", () => {
    expect(invalidParts({ year: "late", day: "wrong" })).toEqual([
      "day",
      "year",
    ]);
  });

  it("counts all three when the date as a whole is wrong", () => {
    expect(invalidParts({ date: "wrong" })).toEqual(["day", "month", "year"]);
  });

  it("is empty when nothing is wrong", () => {
    expect(invalidParts(null)).toEqual([]);
  });
});
