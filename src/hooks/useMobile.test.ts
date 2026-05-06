import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useIsMobile } from "./useMobile";

type Listener = (e: MediaQueryListEvent) => void;

function setupMatchMedia(initialWidth: number) {
  let listener: Listener | null = null;

  Object.defineProperty(window, "innerWidth", {
    writable: true,
    configurable: true,
    value: initialWidth,
  });

  const mql = {
    matches: initialWidth < 768,
    media: "",
    onchange: null,
    addEventListener: vi.fn((_: string, cb: Listener) => {
      listener = cb;
    }),
    removeEventListener: vi.fn(() => {
      listener = null;
    }),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  };

  window.matchMedia = vi.fn().mockReturnValue(mql) as typeof window.matchMedia;

  const fireChange = (newWidth: number) => {
    (window as unknown as { innerWidth: number }).innerWidth = newWidth;
    listener?.({ matches: newWidth < 768 } as MediaQueryListEvent);
  };

  return { fireChange };
}

describe("useIsMobile", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("returns true when window width is below the mobile breakpoint", () => {
    setupMatchMedia(500);
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(true);
  });

  it("returns false when window width is at or above the mobile breakpoint", () => {
    setupMatchMedia(1024);
    const { result } = renderHook(() => useIsMobile());
    expect(result.current).toBe(false);
  });

  it("updates when the media query changes", () => {
    const { fireChange } = setupMatchMedia(1024);
    const { result } = renderHook(() => useIsMobile());

    expect(result.current).toBe(false);

    act(() => {
      fireChange(400);
    });

    expect(result.current).toBe(true);
  });
});
