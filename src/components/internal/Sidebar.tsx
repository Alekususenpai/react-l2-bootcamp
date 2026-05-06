import {
  Code,
  Play,
  Trophy,
  Flame,
  Check,
  Bug,
  Wrench,
  ExternalLink,
  BookOpen,
} from "lucide-react";
import { Link, useLocation } from "react-router";
import {
  Sidebar as AppSidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import { Progress } from "@/components/ui/progress";
import type { Day, ExerciseType } from "@/types/challenge";
import { useExerciseCompletion } from "@/hooks/useExerciseCompletion";
import { ThemeSwitcher } from "@/components/internal/ThemeSwitcher";

const getIcon = (type: ExerciseType, completed: boolean) => {
  if (completed) return <Check className="h-4 w-4 text-green-600" />;
  if (type === "link")
    return <ExternalLink className="h-4 w-4 text-blue-500" />;
  if (type === "homework")
    return <BookOpen className="h-4 w-4 text-rose-600" />;
  if (type === "bug-challenge") return <Bug className="h-4 w-4 text-red-500" />;
  if (type === "feature-challenge")
    return <Wrench className="h-4 w-4 text-purple-500" />;
  if (type === "bonus") return <Flame className="h-4 w-4 text-orange-500" />;
  if (type === "exercise") return <Play className="h-4 w-4" />;
  return <Code className="h-4 w-4" />;
};

export function Sidebar() {
  const location = useLocation();
  const { isCompleted } = useExerciseCompletion();

  const totalExercises = navigationData.reduce(
    (acc, day) => acc + day.exercises.filter((ex) => ex.type !== "link").length,
    0
  );
  const completedCount = navigationData.reduce(
    (acc, day) =>
      acc +
      day.exercises.filter((ex) => {
        if (ex.type === "link") return false;
        if (ex.type === "homework") return isCompleted(day.id, "homework");
        return isCompleted(day.id, ex.id);
      }).length,
    0
  );
  const completionPercentage =
    totalExercises > 0 ? (completedCount / totalExercises) * 100 : 0;

  return (
    <AppSidebar>
      <SidebarHeader>
        <Link
          to="/"
          className="flex items-center gap-2 rounded-md px-2 py-2 hover:bg-sidebar-accent"
        >
          <Trophy className="h-6 w-6 text-primary" />
          <div>
            <h2 className="text-lg font-semibold">Coding Challenges</h2>
            <p className="text-sm text-muted-foreground">React Bootcamp</p>
          </div>
        </Link>
        <div className="mt-4 rounded-md bg-sidebar-accent/50 px-2 py-3">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-medium text-muted-foreground">
              Progress
            </span>
            <span className="text-xs font-semibold">
              {Math.round(completionPercentage)}%
            </span>
          </div>
          <Progress value={completionPercentage} className="h-2" />
          <p className="mt-1 text-xs text-muted-foreground">
            {completedCount} of {totalExercises} completed
          </p>
        </div>
      </SidebarHeader>
      <SidebarContent>
        {navigationData.map((day) => (
          <SidebarGroup key={day.id}>
            <SidebarGroupLabel>{day.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {day.exercises.map((exercise) => {
                  const completed =
                    exercise.type === "homework"
                      ? isCompleted(day.id, "homework")
                      : isCompleted(day.id, exercise.id);
                  return (
                    <SidebarMenuItem key={exercise.id}>
                      <SidebarMenuButton
                        isActive={
                          exercise.type === "homework"
                            ? location.pathname === `/homework/${day.id}`
                            : exercise.type !== "link" &&
                              location.pathname ===
                                `/challenge/${day.id}/${exercise.id}`
                        }
                        render={
                          exercise.type === "link" && exercise.url ? (
                            <a
                              href={exercise.url}
                              target="_blank"
                              rel="noopener noreferrer"
                            />
                          ) : exercise.type === "homework" ? (
                            <Link to={`/homework/${day.id}`} />
                          ) : (
                            <Link to={`/challenge/${day.id}/${exercise.id}`} />
                          )
                        }
                      >
                        {getIcon(exercise.type, completed)}
                        <span
                          className={
                            (exercise.type === "homework" &&
                              location.pathname === `/homework/${day.id}`) ||
                            (exercise.type !== "link" &&
                              exercise.type !== "homework" &&
                              location.pathname ===
                                `/challenge/${day.id}/${exercise.id}`)
                              ? "font-semibold"
                              : ""
                          }
                        >
                          {exercise.title}
                        </span>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter className="border-t border-sidebar-border">
        <ThemeSwitcher />
      </SidebarFooter>
    </AppSidebar>
  );
}

// Static navigation data - exercises are defined by their markdown files
const navigationData: Day[] = [
  {
    id: "day-1",
    title: "Day 1",
    exercises: [
      {
        id: "exercise-0",
        title: "Exercise 0",
        type: "exercise",
      },
      {
        id: "exercise-1",
        title: "Exercise 1",
        type: "exercise",
      },
      {
        id: "exercise-2",
        title: "Exercise 2",
        type: "exercise",
      },
      {
        id: "exercise-3",
        title: "Exercise 3",
        type: "exercise",
      },
      {
        id: "exercise-4",
        title: "Exercise 4",
        type: "exercise",
      },
      {
        id: "exercise-5",
        title: "Exercise 5",
        type: "exercise",
      },
      {
        id: "exercise-6",
        title: "Exercise 6",
        type: "exercise",
      },
      {
        id: "homework",
        title: "Homework",
        type: "homework",
      },
    ],
  },
  {
    id: "day-2",
    title: "Day 2",
    exercises: [
      {
        id: "exercise-7",
        title: "Exercise 7",
        type: "exercise",
      },
      {
        id: "exercise-8",
        title: "Exercise 8",
        type: "exercise",
      },
      {
        id: "exercise-9",
        title: "Exercise 9",
        type: "exercise",
      },
      {
        id: "exercise-10",
        title: "Exercise 10",
        type: "exercise",
      },
      {
        id: "exercise-11",
        title: "Exercise 11",
        type: "exercise",
      },
      {
        id: "homework",
        title: "Homework",
        type: "homework",
      },
    ],
  },
  {
    id: "day-3",
    title: "Day 3",
    exercises: [
      {
        id: "exercise-12",
        title: "Exercise 12",
        type: "exercise",
      },
      {
        id: "exercise-13",
        title: "Exercise 13",
        type: "exercise",
      },
      {
        id: "live-quiz",
        title: "Live Quiz",
        type: "link",
        url: "https://bootcamp-quiz.netlify.app/quizzes/react-mid/",
      },
      {
        id: "challenge-1-feature",
        title: "Challenge 1: Feature",
        type: "feature-challenge",
      },
      {
        id: "challenge-2-bug",
        title: "Challenge 2: Bug",
        type: "bug-challenge",
      },
      {
        id: "homework",
        title: "Homework",
        type: "homework",
      },
    ],
  },
  {
    id: "resources",
    title: "Resources",
    exercises: [
      {
        id: "react-docs",
        title: "React Docs",
        type: "link",
        url: "https://react.dev/",
      },
      {
        id: "certification-training",
        title: "Cert Training (Homework)",
        type: "link",
        url: "https://certificates.dev/react/dashboard/training/level-2-training?chapter=start-here&part=1",
      },
    ],
  },
];
