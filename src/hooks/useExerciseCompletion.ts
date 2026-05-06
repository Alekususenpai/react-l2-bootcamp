import { useLocalStorage } from "@uidotdev/usehooks";

type CompletedExercises = {
  [key: string]: boolean; // key format: "day-1/exercise-1"
};

export function useExerciseCompletion() {
  const [completedExercises, setCompletedExercises] =
    useLocalStorage<CompletedExercises>("completed-exercises", {});

  const isCompleted = (day: string, exercise: string): boolean => {
    const key = `${day}/${exercise}`;
    return completedExercises[key] || false;
  };

  const toggleCompletion = (day: string, exercise: string): void => {
    const key = `${day}/${exercise}`;
    setCompletedExercises((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const setCompleted = (
    day: string,
    exercise: string,
    completed: boolean
  ): void => {
    const key = `${day}/${exercise}`;
    setCompletedExercises((prev) => ({
      ...prev,
      [key]: completed,
    }));
  };

  return {
    isCompleted,
    toggleCompletion,
    setCompleted,
    completedExercises,
  };
}
