import { dateFields, enterDate, sendDate } from "@/test/date-form";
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

function field(name: string) {
  return screen.getByRole("textbox", { name });
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2023, 0, 19, 12));
});

afterEach(() => {
  vi.useRealTimers();
});

describe("AgeCalculator errors", () => {
  it("stays quiet while the first date is still being typed", async () => {
    render(<AgeCalculator />);

    const user = await enterDate("98", "14", "2177");
    await user.tab();

    for (const input of dateFields()) expect(input).toBeValid();
  });

  it("asks for every field when the form is sent empty", async () => {
    render(<AgeCalculator />);

    await sendDate();

    for (const input of dateFields()) {
      expect(input).toBeInvalid();
      expect(input).toHaveAccessibleDescription("This field is required");
    }
  });

  it("gives each wrong field its own reason", async () => {
    render(<AgeCalculator />);

    await sendDate("98", "14", "2177");

    expect(field("Day")).toHaveAccessibleDescription("Must be a valid day");
    expect(field("Month")).toHaveAccessibleDescription("Must be a valid month");
    expect(field("Year")).toHaveAccessibleDescription("Must be in the past");
  });

  it("leaves the fields that are right alone", async () => {
    render(<AgeCalculator />);

    await sendDate("24", "14", "1984");

    expect(field("Month")).toBeInvalid();
    expect(field("Day")).toBeValid();
    expect(field("Day")).not.toHaveAccessibleDescription();
    expect(field("Year")).toBeValid();
  });

  it("marks all three fields with one shared reason when the date does not exist", async () => {
    render(<AgeCalculator />);

    await sendDate("31", "04", "1991");

    expect(screen.getAllByText("Must be a valid date")).toHaveLength(1);
    for (const input of dateFields()) {
      expect(input).toBeInvalid();
      expect(input).toHaveAccessibleDescription("Must be a valid date");
    }
  });

  it("moves to the first wrong field, not simply the first field", async () => {
    render(<AgeCalculator />);

    await sendDate("24", "14", "");

    expect(field("Month")).toHaveFocus();
  });

  it("already says what is wrong at the moment focus lands", async () => {
    render(<AgeCalculator />);
    const heard: (string | null)[] = [];
    field("Month").addEventListener("focus", ({ currentTarget }) => {
      const input = currentTarget as HTMLInputElement;
      const reason = document.getElementById(
        input.getAttribute("aria-describedby") ?? "",
      );
      heard.push(reason?.textContent ?? null);
    });

    await sendDate("24", "14", "1984");

    expect(heard.at(-1)).toBe("Must be a valid month");
  });

  it("lets the next keys replace the wrong value, though the field is full", async () => {
    render(<AgeCalculator />);

    const user = await sendDate("98", "09", "1984");
    await user.keyboard("24");

    expect(field("Day")).toHaveValue("24");
  });

  it("drops the error of the field being fixed and keeps the others", async () => {
    render(<AgeCalculator />);

    const user = await sendDate("98", "14", "2177");
    await user.keyboard("2");

    expect(field("Day")).toBeValid();
    expect(field("Day")).not.toHaveAccessibleDescription();
    expect(field("Month")).toBeInvalid();
    expect(field("Year")).toBeInvalid();
  });

  it("clears a date that does not exist from all three fields once any of them changes", async () => {
    render(<AgeCalculator />);

    const user = await sendDate("31", "04", "1991");
    await user.type(field("Month"), "{Backspace}5");

    for (const input of dateFields()) expect(input).toBeValid();
    expect(screen.queryByText("Must be a valid date")).not.toBeInTheDocument();
  });

  it("brings the error back when the fix is still wrong", async () => {
    render(<AgeCalculator />);

    const user = await sendDate("98", "09", "1984");
    await user.keyboard("99{Enter}");

    expect(field("Day")).toHaveAccessibleDescription("Must be a valid day");
  });

  it("clears every error and shows the age once the date is right", async () => {
    render(<AgeCalculator />);

    const user = await sendDate("98", "09", "1984");
    await user.keyboard("24{Enter}");

    for (const input of dateFields()) expect(input).toBeValid();
    expect(screen.getByRole("status")).toHaveTextContent("Age: 38 years");
    expect(field("Day")).toHaveFocus();
  });

  it("announces which fields to check", async () => {
    render(<AgeCalculator />);

    await sendDate("24", "14", "2177");

    expect(screen.getByRole("status")).toHaveTextContent(
      "Not calculated. Check the month and year.",
    );
  });

  it.each([
    ["the same mistake", "98", "Not calculated. Check the day."],
    ["the same date", "24", "Age: 38 years, 3 months and 26 days"],
  ])("announces %s again when it is sent twice", async (_, day, message) => {
    render(<AgeCalculator />);

    const user = await sendDate(day, "09", "1984");
    const first = screen.getByText(message);
    await user.keyboard("{Enter}");

    expect(screen.getByText(message)).not.toBe(first);
  });

  it("says nothing new while a mistake is being fixed", async () => {
    render(<AgeCalculator />);

    const user = await sendDate("98", "14", "1984");
    const announcement = screen.getByText(/^Not calculated/);
    await user.keyboard("24");

    expect(screen.getByText(/^Not calculated/)).toBe(announcement);
    expect(announcement).toHaveTextContent("Check the day and month.");
  });
});
