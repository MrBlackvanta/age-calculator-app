import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vite-plus/test";
import NotFound, { metadata } from "./not-found";

describe("NotFound", () => {
  it("names the problem and offers one way back", () => {
    render(<NotFound />);

    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "This page was never born",
      }),
    ).toBeVisible();
    expect(screen.getAllByRole("link")).toEqual([
      screen.getByRole("link", { name: "Back to the calculator" }),
    ]);
    expect(screen.getByRole("link")).toHaveAttribute("href", "/");
  });

  it("carries its own title and drops the home canonical", () => {
    expect(metadata.title).toBe("Yearsworth | Page not found");
    expect(metadata.alternates).toEqual({ canonical: null });
  });
});
