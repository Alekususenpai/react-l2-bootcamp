import { useState } from "react";
import { useParams, useSearchParams } from "react-router";
import {
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Play,
  Flame,
  Bug,
  Wrench,
} from "lucide-react";
import {
  Collapsible,
  CollapsibleTrigger,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import { Button } from "@/components/ui/button";
import { Window } from "@/components/ui/window";
import { useTextFile } from "@/hooks/useTextFile";
import { MarkdownRenderer } from "@/components/internal/MarkdownRenderer";
import { PageHeader } from "@/components/internal/PageHeader";
import Challenge from "@/components/internal/Challenge";

const getTypeIcon = (type: string | undefined) => {
  if (type?.includes("bonus")) {
    return <Flame className="h-4 w-4" />;
  } else if (type?.includes("bug")) {
    return <Bug className="h-4 w-4" />;
  } else if (type?.includes("feature")) {
    return <Wrench className="h-4 w-4" />;
  } else {
    return <Play className="h-4 w-4" />;
  }
};

export default function ChallengePage() {
  const { day, exercise } = useParams<{ day: string; exercise: string }>();
  const [searchParams, setSearchParams] = useSearchParams();
  const [isInstructionsExpanded, setIsInstructionsExpanded] = useState(true);

  const showSolution = searchParams.get("solution") === "true";

  const toggleSolution = () => {
    const next = new URLSearchParams(searchParams);
    if (showSolution) {
      next.delete("solution");
    } else {
      next.set("solution", "true");
    }
    setSearchParams(next, { replace: true });
  };

  const baseExerciseName = exercise?.replace(/-end$/, "") || "";
  const instructionsPath = `/src/challenges/${day}/instructions/${baseExerciseName}.md`;
  const exerciseTitle =
    exercise?.replace(/-/g, " ").replace(/\b\w/g, (l) => l.toUpperCase()) ||
    "Exercise";

  const { data: markdownContent, error: markdownError } =
    useTextFile(instructionsPath);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PageHeader
        dayTitle={day?.replace("-", " ").toUpperCase() || ""}
        title={exerciseTitle}
        icon={getTypeIcon(exercise)}
        day={day || ""}
        exerciseId={exercise || ""}
        extraActions={
          <Button
            variant="outline"
            size="sm"
            onClick={toggleSolution}
            className="flex items-center gap-2"
          >
            {showSolution ? (
              <>
                <EyeOff className="h-4 w-4" />
                <span className="hidden md:inline">Hide Solution</span>
              </>
            ) : (
              <>
                <Eye className="h-4 w-4" />
                <span className="hidden md:inline">Show Solution</span>
              </>
            )}
          </Button>
        }
      />
      <div className="flex-1 space-y-6 p-6">
        <Collapsible
          open={isInstructionsExpanded}
          onOpenChange={setIsInstructionsExpanded}
        >
          <div className="rounded-xl border border-border bg-card shadow-sm">
            <CollapsibleTrigger className="w-full">
              <div className="flex items-center justify-between p-6 transition-colors hover:bg-accent/5">
                <h3 className="text-xl font-semibold">
                  Challenge Instructions
                </h3>
                {isInstructionsExpanded ? (
                  <ChevronUp className="h-5 w-5 text-muted-foreground" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-muted-foreground" />
                )}
              </div>
            </CollapsibleTrigger>
            <CollapsibleContent>
              <div className="border-t border-border">
                <div className="p-6">
                  {markdownError ? (
                    <div className="py-8 text-center">
                      <div className="text-red-500">
                        Failed to load instructions
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {markdownError}
                      </p>
                    </div>
                  ) : markdownContent ? (
                    <MarkdownRenderer content={markdownContent} />
                  ) : (
                    <div className="py-8 text-center">
                      <p className="text-muted-foreground">
                        No instructions available for this challenge.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </CollapsibleContent>
          </div>
        </Collapsible>
        <Window
          fileName={`${exercise}${showSolution ? "-end" : ""}.jsx`}
          fileType="React Component"
          showSolutionBadge={showSolution}
        >
          <Challenge
            day={day || ""}
            exercise={exercise || ""}
            showSolution={showSolution}
          />
        </Window>
      </div>
    </div>
  );
}
