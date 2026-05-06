import { ChevronDown, Moon, Sun, SunDim } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { type Theme, useTheme } from "@/hooks/useTheme";

const themeOptions = [
  { value: "light", label: "Light", icon: Sun },
  { value: "dark", label: "Dark", icon: Moon },
  { value: "dim", label: "Dim", icon: SunDim },
] as const satisfies readonly {
  value: Theme;
  label: string;
  icon: typeof Sun;
}[];

export function ThemeSwitcher() {
  const { theme, setTheme } = useTheme();
  const currentTheme =
    themeOptions.find((option) => option.value === theme) ?? themeOptions[0];
  const CurrentThemeIcon = currentTheme.icon;

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="outline"
            size="sm"
            aria-label={`Theme: ${currentTheme.label}`}
            className="h-9 w-full justify-between border-sidebar-border bg-sidebar-accent/50 px-2.5 text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
          >
            <span className="flex min-w-0 items-center gap-2">
              <CurrentThemeIcon className="h-4 w-4" />
              <span className="truncate">Theme</span>
            </span>
            <span className="flex items-center gap-1 text-xs text-sidebar-foreground/70">
              {currentTheme.label}
              <ChevronDown className="h-3.5 w-3.5" />
            </span>
          </Button>
        }
      />
      <DropdownMenuContent side="top" align="start" sideOffset={8}>
        <DropdownMenuRadioGroup
          value={theme}
          onValueChange={(value) => setTheme(value as Theme)}
        >
          {themeOptions.map((option) => {
            const ThemeIcon = option.icon;

            return (
              <DropdownMenuRadioItem key={option.value} value={option.value}>
                <ThemeIcon className="h-4 w-4" />
                <span>{option.label}</span>
              </DropdownMenuRadioItem>
            );
          })}
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
