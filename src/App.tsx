import { Routes, Route } from "react-router";
import { ErrorBoundary } from "react-error-boundary";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Sidebar } from "@/components/internal/Sidebar";
import { ThemeProvider } from "@/hooks/useTheme";
import Home from "./pages/Home";
import Challenge from "./pages/Challenge";
import Homework from "./pages/Homework";

function AppErrorFallback({
  resetErrorBoundary,
}: {
  resetErrorBoundary: () => void;
}) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="text-center">
        <h1 className="mb-4 text-6xl font-bold text-foreground">500</h1>
        <h2 className="mb-2 text-2xl font-semibold text-foreground">
          Something went wrong
        </h2>
        <p className="mb-6 text-muted-foreground">
          An unexpected error occurred. Please try again.
        </p>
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
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary
      FallbackComponent={AppErrorFallback}
      onError={(error, errorInfo) => {
        console.error("App error caught by boundary:", error, errorInfo);
      }}
    >
      <ThemeProvider>
        <SidebarProvider>
          <div className="flex min-h-screen w-full">
            <Sidebar />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/homework/:day" element={<Homework />} />
                <Route
                  path="/challenge/:day/:exercise"
                  element={<Challenge />}
                />
              </Routes>
            </main>
          </div>
        </SidebarProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}
