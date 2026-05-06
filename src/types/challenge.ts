export type ExerciseType =
  | "exercise"
  | "bonus"
  | "bug-challenge"
  | "feature-challenge"
  | "homework"
  | "link";

export type Exercise = {
  id: string;
  title: string;
  type: ExerciseType;
  description?: string;
  url?: string; // For external links
};

export type Day = {
  id: string;
  title: string;
  exercises: Exercise[];
};
