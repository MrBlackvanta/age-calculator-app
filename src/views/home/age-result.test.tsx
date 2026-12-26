import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import {
  afterEach,
  beforeEach,
  describe,
  expect,
  it,
  vi,
} from "vite-plus/test";
import AgeCalculator from "./age-calculator";

async function enter(...parts: string[]) {
  const user = userEvent.setup();
  const fields = within(
    screen.getByRole("group", { name: "Date of birth" }),
  ).getAllByRole("textbox");

  for (const [index, field] of fields.entries()) {
    await user.clear(field);
    if (parts[index]) await user.type(field, parts[index]);
  }

  return user;
}

async function submit(...parts: string[]) {
  const user = await enter(...parts);
  await user.click(screen.getByRole("button", { name: "Calculate age" }));
}

beforeEach(() => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(2023, 0, 19, 12));
});

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllEnvs();
});

describe("AgeCalculator result", () => {
  it("shows three dashes to fill and announces nothing before a date is sent", () => {
    render(<AgeCalculator />);

    expect(screen.getAllByText("- -")).toHaveLength(3);
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("shows the age and announces it as one sentence", async () => {
    render(<AgeCalculator />);

    await submit("24", "09", "1984");

    expect(screen.getByText("38")).toBeVisible();
    expect(screen.getByText("3")).toBeVisible();
    expect(screen.getByText("26")).toBeVisible();
    expect(screen.getByRole("status")).toHaveTextContent(
      "Age: 38 years, 3 months and 26 days",
    );
  });

  it("calculates on Enter from any field", async () => {
    render(<AgeCalculator />);

    const user = await enter("24", "09", "1984");
    await user.click(screen.getByRole("textbox", { name: "Day" }));
    await user.keyboard("{Enter}");

    expect(screen.getByRole("status")).toHaveTextContent("Age: 38 years");
  });

  it("says one year, one month and one day in the singular", async () => {
    render(<AgeCalculator />);

    await submit("18", "12", "2021");

    expect(screen.getByRole("status")).toHaveTextContent(
      "Age: 1 year, 1 month and 1 day",
    );
    expect(screen.getByText("year")).toBeVisible();
    expect(screen.getByText("month")).toBeVisible();
    expect(screen.getByText("day")).toBeVisible();
  });

  it("counts someone born today as zero instead of leaving the dashes", async () => {
    render(<AgeCalculator />);

    await submit("19", "01", "2023");

    expect(screen.getByRole("status")).toHaveTextContent(
      "Age: 0 years, 0 months and 0 days",
    );
    expect(screen.queryByText("- -")).not.toBeInTheDocument();
  });

  it("keeps the last age while a new date is typed, then replaces it", async () => {
    render(<AgeCalculator />);

    await submit("24", "09", "1984");
    const user = await enter("19", "01", "2000");
    expect(screen.getByRole("status")).toHaveTextContent("Age: 38 years");

    await user.keyboard("{Enter}");
    expect(screen.getByRole("status")).toHaveTextContent(
      "Age: 23 years, 0 months and 0 days",
    );
  });

  it("drops the old age when the next date does not exist", async () => {
    render(<AgeCalculator />);

    await submit("24", "09", "1984");
    await submit("31", "04", "1991");

    expect(screen.getAllByText("- -")).toHaveLength(3);
    expect(screen.getByRole("status")).toBeEmptyDOMElement();
  });

  it("goes by the visitor's own calendar day, not the one in UTC", async () => {
    vi.stubEnv("TZ", "Africa/Cairo");
    vi.setSystemTime("2023-01-18T22:30:00Z");
    render(<AgeCalculator />);

    await submit("19", "01", "2023");

    expect(screen.getByRole("status")).toHaveTextContent("Age: 0 years");
  });

  it("takes today at the moment of sending, on a page left open overnight", async () => {
    render(<AgeCalculator />);
    vi.setSystemTime(new Date(2023, 0, 20, 12));

    await submit("20", "01", "2022");

    expect(screen.getByRole("status")).toHaveTextContent(
      "Age: 1 year, 0 months and 0 days",
    );
  });
});
