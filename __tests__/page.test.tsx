import { redirect } from "next/navigation";
import { expect, test, vi } from "vitest";

import Home from "@/app/page";

vi.mock("next/navigation", () => ({
  redirect: vi.fn(),
}));

test("Home redirects to the movie overview", () => {
  Home();
  expect(redirect).toHaveBeenCalledWith("/movies");
});
