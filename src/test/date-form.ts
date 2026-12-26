import { screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";

export function dateFields() {
  return within(
    screen.getByRole("group", { name: "Date of birth" }),
  ).getAllByRole("textbox");
}

export async function enterDate(...parts: string[]) {
  const user = userEvent.setup();

  for (const [index, field] of dateFields().entries()) {
    await user.clear(field);
    if (parts[index]) await user.type(field, parts[index]);
  }

  return user;
}

export async function sendDate(...parts: string[]) {
  const user = await enterDate(...parts);
  await user.click(screen.getByRole("button", { name: "Calculate age" }));

  return user;
}
