import type { ReactNode } from "react";
import { Code } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type WindowProps = {
  fileName: string;
  fileType?: string;
  children: ReactNode;
  className?: string;
  showSolutionBadge?: boolean;
  headerActions?: ReactNode;
};

export function Window({
  fileName,
  fileType = "React Component",
  children,
  className,
  showSolutionBadge = false,
  headerActions,
}: WindowProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-xl border border-border bg-card shadow-sm",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-border bg-muted/30 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <div className="h-3 w-3 rounded-full bg-red-500"></div>
            <div className="h-3 w-3 rounded-full bg-yellow-500"></div>
            <div className="h-3 w-3 rounded-full bg-green-500"></div>
          </div>
          <div className="text-sm font-medium text-foreground">{fileName}</div>
          {showSolutionBadge && (
            <Badge variant="secondary" className="text-xs">
              Solution
            </Badge>
          )}
          {headerActions}
        </div>
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <Code className="h-3 w-3" />
          <span>{fileType}</span>
        </div>
      </div>
      <div className="min-h-[400px] bg-secondary/20 p-4">{children}</div>
    </div>
  );
}
