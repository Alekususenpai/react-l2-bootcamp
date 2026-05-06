import type { ReactNode } from "react";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Check } from "lucide-react";
import { useExerciseCompletion } from "@/hooks/useExerciseCompletion";

type PageHeaderProps = {
  dayTitle: string;
  title: string;
  icon: ReactNode;
  badge?: ReactNode;
  day: string;
  exerciseId: string;
  extraActions?: ReactNode;
};

export function PageHeader({
  dayTitle,
  title,
  icon,
  badge,
  day,
  exerciseId,
  extraActions,
}: PageHeaderProps) {
  const { isCompleted, toggleCompletion } = useExerciseCompletion();
  const completed = isCompleted(day, exerciseId);

  const handleToggleCompletion = () => {
    toggleCompletion(day, exerciseId);
  };
  return (
    <header className="flex h-16 shrink-0 items-center gap-2 border-b border-border bg-card px-4 shadow-sm">
      <SidebarTrigger className="-ml-1" />
      <div className="flex min-w-0 flex-1 items-center gap-3">
        <Badge variant="outline" className="shrink-0 text-xs">
          {dayTitle}
        </Badge>
        <h1 className="flex items-center gap-2 truncate text-base font-semibold text-foreground sm:text-xl">
          {icon}
          <span className="truncate">{title}</span>
        </h1>
        {badge}
      </div>
      <div className="flex items-center gap-2">
        <Button
          variant={completed ? "default" : "outline"}
          size="sm"
          onClick={handleToggleCompletion}
          className="flex items-center gap-2"
        >
          <Check className="h-4 w-4" />
          <span className="hidden lg:inline">
            {completed ? "Completed" : "Mark Complete"}
          </span>
        </Button>
        {extraActions}
      </div>
    </header>
  );
}
