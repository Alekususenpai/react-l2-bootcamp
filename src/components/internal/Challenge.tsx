import { useState, useEffect, Suspense, lazy, type ComponentType } from "react";
import { Loader2 } from "lucide-react";
import { ErrorBoundary } from "react-error-boundary";

type ChallengeProps = {
  day: string;
  exercise: string;
  showSolution: boolean;
};

export default function Challenge({
  day,
  exercise,
  showSolution,
}: ChallengeProps) {
  const [ChallengeComponent, setChallengeComponent] =
    useState<ComponentType | null>(null);
  const [componentError, setComponentError] = useState<string | null>(null);

  useEffect(() => {
    setChallengeComponent(null);
    setComponentError(null);

    const loadComponent = async () => {
      const basePath = showSolution
        ? `../../challenges/${day}/solutions/${exercise}-end`
        : `../../challenges/${day}/${exercise}`;

      // Try both .jsx and .tsx extensions
      const extensions = [".jsx", ".tsx"];

      for (const ext of extensions) {
        const componentPath = basePath + ext;
        try {
          await import(/* @vite-ignore */ componentPath);
          const LazyComponent = lazy(
            () => import(/* @vite-ignore */ componentPath)
          );
          setChallengeComponent(() => LazyComponent);
          setComponentError(null);
          return; // Success, exit the loop
        } catch (error) {
          // Continue to next extension
          continue;
        }
      }

      // If we get here, neither extension worked
      console.warn(`Component not found: ${day}/${exercise}`);
      setComponentError(`Component not found for ${day}/${exercise}`);
      setChallengeComponent(null);
    };

    loadComponent();
  }, [day, exercise, showSolution]);

  return (
    <div className="challenge-content text-foreground">
      {componentError ? (
        <div className="py-8 text-center">
          <h3 className="mb-2 text-lg font-semibold">
            Challenge Component Not Found
          </h3>
          <p className="mb-4 text-muted-foreground">{componentError}</p>
          <p className="text-sm text-muted-foreground">
            Make sure the component file exists at: /src/challenges/
            {day}/{exercise}.jsx or {exercise}.tsx
          </p>
        </div>
      ) : ChallengeComponent ? (
        <ErrorBoundary
          FallbackComponent={(props) => (
            <ChallengeErrorFallback
              {...props}
              exerciseName={exercise || "unknown"}
            />
          )}
          onError={(error, errorInfo) => {
            console.error("Challenge component error:", error, errorInfo);
          }}
        >
          <Suspense
            fallback={
              <div className="py-8 text-center">
                <Loader2 className="mx-auto mb-4 h-8 w-8 animate-spin text-primary" />
                <p className="text-muted-foreground">
                  Loading challenge component...
                </p>
              </div>
            }
          >
            <ChallengeComponent />
          </Suspense>
        </ErrorBoundary>
      ) : (
        <div className="py-8 text-center">
          <Loader2 className="mx-auto mb-4 h-8 w-8 animate-spin text-primary" />
          <p className="text-muted-foreground">
            Loading challenge component...
          </p>
        </div>
      )}
    </div>
  );
}

function ChallengeErrorFallback({
  error,
  resetErrorBoundary,
  exerciseName,
}: {
  error: Error;
  resetErrorBoundary: () => void;
  exerciseName: string;
}) {
  return (
    <div className="py-8 text-center">
      <h3 className="mb-2 text-lg font-semibold text-foreground">
        Challenge Error
      </h3>
      <p className="mb-4 text-muted-foreground">
        There was an error with the challenge "{exerciseName}".
      </p>
      <details className="mx-auto mb-4 max-w-md text-left">
        <summary className="mb-2 cursor-pointer text-sm text-muted-foreground">
          Error details
        </summary>
        <pre className="mt-2 overflow-auto rounded bg-muted p-2 text-xs">
          {error.message}
          {error.stack && (
            <>
              {"\n\nStack trace:\n"}
              {error.stack}
            </>
          )}
        </pre>
      </details>
      <div className="space-x-2">
        <button
          onClick={resetErrorBoundary}
          className="rounded-lg bg-primary px-4 py-2 text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Try again
        </button>
        <a
          href="/"
          className="rounded-lg bg-secondary px-4 py-2 text-secondary-foreground transition-colors hover:bg-secondary/90"
        >
          Go home
        </a>
      </div>
    </div>
  );
}
