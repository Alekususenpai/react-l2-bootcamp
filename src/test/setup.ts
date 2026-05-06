import "@testing-library/jest-dom/vitest";
import { afterEach, beforeEach, vi } from "vitest";
import { cleanup } from "@testing-library/react";

// Node 25 ships an experimental built-in `localStorage`/`sessionStorage`
// global that is not a real Storage implementation. It leaks into jsdom's
// window, so we install a proper in-memory Storage shim here for both the
// global and the jsdom window before each test.
function createStorage(): Storage {
  let store: Record<string, string> = {};
  return {
    get length() {
      return Object.keys(store).length;
    },
    key(index: number) {
      return Object.keys(store)[index] ?? null;
    },
    getItem(key: string) {
      return Object.prototype.hasOwnProperty.call(store, key)
        ? store[key]
        : null;
    },
    setItem(key: string, value: string) {
      store[key] = String(value);
    },
    removeItem(key: string) {
      delete store[key];
    },
    clear() {
      store = {};
    },
  };
}

function installStorage(
  target: Window | typeof globalThis,
  key: "localStorage" | "sessionStorage"
) {
  Object.defineProperty(target, key, {
    configurable: true,
    writable: true,
    value: createStorage(),
  });
}

beforeEach(() => {
  installStorage(window, "localStorage");
  installStorage(window, "sessionStorage");
  installStorage(globalThis, "localStorage");
  installStorage(globalThis, "sessionStorage");
});

afterEach(() => {
  cleanup();
  window.localStorage.clear();
  window.sessionStorage.clear();
  vi.restoreAllMocks();
});

// jsdom does not implement matchMedia. Provide a basic mock used by hooks
// such as `useIsMobile`. Individual tests can still override this.
if (!window.matchMedia) {
  Object.defineProperty(window, "matchMedia", {
    writable: true,
    value: (query: string) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(), // deprecated
      removeListener: vi.fn(), // deprecated
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }),
  });
}
