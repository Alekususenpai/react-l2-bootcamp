import { SidebarTrigger } from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";

export default function HomePage() {
  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="flex h-16 w-full shrink-0 items-center gap-2 border-b border-border bg-card px-4 shadow-sm">
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mr-2 h-4" />
        <h1 className="text-base font-semibold text-foreground sm:text-xl">
          React Mid-Level Certification{" "}
          <span className="inline text-primary">Bootcamp</span>
        </h1>
      </header>
      <div className="flex flex-1 items-center justify-center">
        <h2 className="max-w-2xl text-center text-5xl leading-tight font-bold text-foreground">
          React Mid-Level Certification
          <span className="block text-primary">Bootcamp</span>
        </h2>
      </div>
    </div>
  );
}
