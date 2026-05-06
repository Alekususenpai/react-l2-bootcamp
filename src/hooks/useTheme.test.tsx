import { type ReactNode } from "react";
import { act, renderHook } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { ThemeProvider, useTheme } from "./useTheme";

function wrapper({ children }: { children: ReactNode }) {
  return <ThemeProvider>{children}</ThemeProvider>;
}

function resetRootTheme() {
  const root = document.documentElement;

  root.classList.remove("dark", "dim");
  root.removeAttribute("data-theme");
  root.style.colorScheme = "";
}

describe("useTheme", () => {
  afterEach(() => {
    resetRootTheme();
  });

  it("defaults to light theme", () => {
    const { result } = renderHook(() => useTheme(), { wrapper });

    expect(result.current.theme).toBe("light");
    expect(document.documentElement).toHaveAttribute("data-theme", "light");
    expect(window.localStorage.getItem("bootcamp-theme")).toBe("light");
  });

  it("applies and persists dark theme", () => {
    const { result } = renderHook(() => useTheme(), { wrapper });

    act(() => {
      result.current.setTheme("dark");
    });

    expect(result.current.theme).toBe("dark");
    expect(document.documentElement).toHaveClass("dark");
    expect(document.documentElement).not.toHaveClass("dim");
    expect(window.localStorage.getItem("bootcamp-theme")).toBe("dark");
  });

  it("applies dim as a dark variant", () => {
    const { result } = renderHook(() => useTheme(), { wrapper });

    act(() => {
      result.current.setTheme("dim");
    });

    expect(result.current.theme).toBe("dim");
    expect(document.documentElement).toHaveClass("dark", "dim");
    expect(document.documentElement).toHaveAttribute("data-theme", "dim");
  });

  it("loads a valid saved theme", () => {
    window.localStorage.setItem("bootcamp-theme", "dim");

    const { result } = renderHook(() => useTheme(), { wrapper });

    expect(result.current.theme).toBe("dim");
    expect(document.documentElement).toHaveClass("dark", "dim");
  });
});
