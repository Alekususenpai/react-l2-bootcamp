import { useParams } from "react-router";
import { Card, CardContent } from "@/components/ui/card";
import { BookOpen } from "lucide-react";
import { useTextFile } from "@/hooks/useTextFile";
import { MarkdownRenderer } from "@/components/internal/MarkdownRenderer";
import { PageHeader } from "@/components/internal/PageHeader";

export default function HomeworkPage() {
  const { day } = useParams<{ day: string }>();
  const homeworkPath = `/src/challenges/homework/${day}-homework.md`;
  const dayTitle = day?.replace("-", " ").toUpperCase() || "Homework";

  const { data: markdownContent, error: markdownError } =
    useTextFile(homeworkPath);

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <PageHeader
        dayTitle={dayTitle}
        title="Homework"
        icon={<BookOpen className="h-4 w-4" />}
        day={day || ""}
        exerciseId="homework"
      />

      <div className="flex-1 p-6">
        <Card>
          <CardContent className="px-6">
            {markdownError ? (
              <div className="py-8 text-center">
                <div className="mb-2 text-red-500">Failed to load homework</div>
                <p className="text-sm text-muted-foreground">{markdownError}</p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Expected file: /src/components/homework/{day}-homework.md
                </p>
              </div>
            ) : markdownContent ? (
              <MarkdownRenderer content={markdownContent} />
            ) : (
              <div className="py-8 text-center">
                <BookOpen className="mx-auto mb-4 h-12 w-12 text-muted-foreground" />
                <h3 className="mb-2 text-lg font-semibold">
                  No homework available
                </h3>
                <p className="text-muted-foreground">
                  No homework has been assigned for {dayTitle} yet.
                </p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
