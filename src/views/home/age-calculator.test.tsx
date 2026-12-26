import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { renderToString } from "react-dom/server";
import { describe, expect, it } from "vite-plus/test";
import AgeCalculator from "./age-calculator";

function dateFields() {
  return within(
    screen.getByRole("group", { name: "Date of birth" }),
  ).getAllByRole("textbox");
}

describe("AgeCalculator form", () => {
  it("asks for the day, month and year as one named group, in that order", () => {
    render(<AgeCalculator />);

    expect(dateFields()).toEqual([
      screen.getByRole("textbox", { name: "Day" }),
      screen.getByRole("textbox", { name: "Month" }),
      screen.getByRole("textbox", { name: "Year" }),
    ]);
  });

  it("lets the browser fill in a saved birthday and open the number pad", () => {
    render(<AgeCalculator />);

    const hints = dateFields().map((field) => [
      field.getAttribute("autocomplete"),
      field.getAttribute("inputmode"),
    ]);

    expect(hints).toEqual([
      ["bday-day", "numeric"],
      ["bday-month", "numeric"],
      ["bday-year", "numeric"],
    ]);
  });

  it("announces every field as required", () => {
    render(<AgeCalculator />);

    for (const field of dateFields()) expect(field).toBeRequired();
  });

  it("keeps what is typed in its own field, up to the length of the format", async () => {
    const user = userEvent.setup();
    render(<AgeCalculator />);

    const [day, month, year] = dateFields();
    await user.type(day!, "245");
    await user.type(month!, "091");
    await user.type(year!, "19845");

    expect(day).toHaveValue("24");
    expect(month).toHaveValue("09");
    expect(year).toHaveValue("1984");
  });

  it("keeps a day typed before the page is ready when the month follows", async () => {
    const user = userEvent.setup();
    const container = document.createElement("div");
    container.innerHTML = renderToString(<AgeCalculator />);
    document.body.append(container);
    container.querySelector("input")!.value = "24";

    render(<AgeCalculator />, { container, hydrate: true });
    await user.type(screen.getByRole("textbox", { name: "Month" }), "09");

    expect(dateFields()[0]).toHaveValue("24");
  });

  it("names the icon button and submits with it", () => {
    render(<AgeCalculator />);

    expect(
      screen.getByRole("button", { name: "Calculate age" }),
    ).toHaveAttribute("type", "submit");
  });

  it("leaves the date out of the URL if the form submits before the page is ready", () => {
    render(<AgeCalculator />);

    const form = dateFields()[0]!.closest("form")!;

    expect([...new FormData(form).keys()]).toEqual([]);
  });
});
