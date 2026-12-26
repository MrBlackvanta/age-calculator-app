import { takeMoved } from "@/test/animate";
import { sendDate } from "@/test/date-form";
import { installMatchMedia } from "@/test/media";
import { render, screen } from "@testing-library/react";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";
import AgeCalculator from "./age-calculator";
import { clearance } from "./row-motion";

function movedText() {
  return takeMoved().map((element) => element.textContent);
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2023, 0, 19, 12));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("result motion", () => {
  it("holds still on load and moves the three words for the first age", async () => {
    render(<AgeCalculator />);
    expect(movedText()).toEqual([]);

    await sendDate("24", "09", "1984");

    expect(movedText()).toEqual(["years", "months", "days"]);
  });

  it("counts from the dashes to the age in the same place", async () => {
    render(<AgeCalculator />);
    const [years] = screen.getAllByText("- -");

    await sendDate("24", "09", "1984");

    expect(years).toContainElement(screen.getByText("38"));
    expect(years?.style.getPropertyValue("--count")).toBe("38");
  });

  it("holds still when the same date is sent twice", async () => {
    render(<AgeCalculator />);

    const user = await sendDate("24", "09", "1984");
    takeMoved();
    await user.keyboard("{Enter}");

    expect(movedText()).toEqual([]);
  });

  it("moves only the rows whose number changed", async () => {
    render(<AgeCalculator />);

    await sendDate("24", "09", "1984");
    takeMoved();
    await sendDate("23", "09", "1984");

    expect(movedText()).toEqual(["days"]);
  });

  it("brings the dashes back when a wrong date follows an age", async () => {
    render(<AgeCalculator />);

    await sendDate("24", "09", "1984");
    takeMoved();
    await sendDate("98", "09", "1984");

    expect(movedText()).toEqual([
      "years",
      "- -",
      "months",
      "- -",
      "days",
      "- -",
    ]);
  });

  it("never moves for an error when there was no age to take away", async () => {
    render(<AgeCalculator />);

    await sendDate("98", "09", "1984");
    await sendDate("31", "04", "1991");

    expect(movedText()).toEqual([]);
  });

  it("shows the age without moving anything under reduced motion", async () => {
    installMatchMedia(["(prefers-reduced-motion: reduce)"]);
    render(<AgeCalculator />);

    await sendDate("24", "09", "1984");

    expect(movedText()).toEqual([]);
    expect(screen.getByRole("status")).toHaveTextContent("Age: 38 years");
  });
});

describe("clearance", () => {
  it("makes room for the longer of the two numbers, counting up or down", () => {
    const up = clearance("3", "38", 100, 0);
    const down = clearance("38", "3", 100, 0);

    expect(up).toBe(down);
    expect(up).toBe(2 * clearance("3", "8", 100, 0));
  });

  it("subtracts the width the final number already takes, at the size on screen", () => {
    expect(clearance("0", "38", 104, 127.2)).toBeCloseTo(12.6, 1);
    expect(clearance("0", "38", 56, 68.5)).toBeCloseTo(6.8, 1);
  });
});
