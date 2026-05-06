import { describe, it, expect, vi, beforeEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import { useTextFile } from "./useTextFile";

describe("useTextFile", () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it("does nothing when filePath is empty", () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch");
    const { result } = renderHook(() => useTextFile(""));

    expect(fetchSpy).not.toHaveBeenCalled();
    expect(result.current.data).toBeNull();
    expect(result.current.error).toBeNull();
    expect(result.current.loading).toBe(false);
  });

  it("loads text content successfully", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("# Hello", { status: 200, statusText: "OK" })
    );

    const { result } = renderHook(() => useTextFile("/some/file.md"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toBe("# Hello");
    expect(result.current.error).toBeNull();
  });

  it("returns an error when the response is not ok", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("nope", { status: 404, statusText: "Not Found" })
    );

    const { result } = renderHook(() => useTextFile("/missing.md"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toBeNull();
    expect(result.current.error).toMatch(/Not Found/);
  });

  it("treats HTML responses as missing files (dev server fallback)", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("<!DOCTYPE html><html></html>", { status: 200 })
    );

    const { result } = renderHook(() => useTextFile("/oops.md"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toBeNull();
    expect(result.current.error).toMatch(/File not found/);
  });

  it("treats empty responses as an error", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValue(
      new Response("   ", { status: 200 })
    );

    const { result } = renderHook(() => useTextFile("/empty.md"));

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.data).toBeNull();
    expect(result.current.error).toMatch(/empty/);
  });

  it("uses the provided custom errorMessage when fetch rejects with a non-Error", async () => {
    vi.spyOn(globalThis, "fetch").mockRejectedValue("boom");

    const { result } = renderHook(() =>
      useTextFile("/x.md", { errorMessage: "Custom failure" })
    );

    await waitFor(() => {
      expect(result.current.loading).toBe(false);
    });

    expect(result.current.error).toBe("Custom failure");
  });
});
