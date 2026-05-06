import { describe, it, expect } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { useExerciseCompletion } from "./useExerciseCompletion";

describe("useExerciseCompletion", () => {
  it("starts with no completed exercises", () => {
    const { result } = renderHook(() => useExerciseCompletion());

    expect(result.current.completedExercises).toEqual({});
    expect(result.current.isCompleted("day-1", "exercise-1")).toBe(false);
  });

  it("toggleCompletion flips state for a given exercise", () => {
    const { result } = renderHook(() => useExerciseCompletion());

    act(() => {
      result.current.toggleCompletion("day-1", "exercise-1");
    });
    expect(result.current.isCompleted("day-1", "exercise-1")).toBe(true);

    act(() => {
      result.current.toggleCompletion("day-1", "exercise-1");
    });
    expect(result.current.isCompleted("day-1", "exercise-1")).toBe(false);
  });

  it("setCompleted explicitly sets the value", () => {
    const { result } = renderHook(() => useExerciseCompletion());

    act(() => {
      result.current.setCompleted("day-2", "exercise-7", true);
    });
    expect(result.current.isCompleted("day-2", "exercise-7")).toBe(true);

    act(() => {
      result.current.setCompleted("day-2", "exercise-7", false);
    });
    expect(result.current.isCompleted("day-2", "exercise-7")).toBe(false);
  });

  it("tracks completion independently per day/exercise", () => {
    const { result } = renderHook(() => useExerciseCompletion());

    act(() => {
      result.current.setCompleted("day-1", "exercise-1", true);
    });
    act(() => {
      result.current.setCompleted("day-2", "exercise-7", true);
    });

    expect(result.current.isCompleted("day-1", "exercise-1")).toBe(true);
    expect(result.current.isCompleted("day-2", "exercise-7")).toBe(true);
    expect(result.current.isCompleted("day-1", "exercise-2")).toBe(false);
  });

  it("persists state to localStorage", () => {
    const { result } = renderHook(() => useExerciseCompletion());

    act(() => {
      result.current.setCompleted("day-3", "exercise-12", true);
    });

    const stored = window.localStorage.getItem("completed-exercises");
    expect(stored).not.toBeNull();
    expect(JSON.parse(stored as string)).toEqual({
      "day-3/exercise-12": true,
    });
  });
});
