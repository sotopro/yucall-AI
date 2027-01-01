"use client";

import { useEffect, useSyncExternalStore } from "react";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";

const listeners = new Set<() => void>();

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

const isDarkSaved = () => localStorage.getItem("theme") !== "light";

// The server always renders the dark theme.
const isDarkOnServer = () => true;

export function ThemeToggle() {
  const isDark = useSyncExternalStore(subscribe, isDarkSaved, isDarkOnServer);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDark);
  }, [isDark]);

  const toggle = () => {
    localStorage.setItem("theme", isDark ? "light" : "dark");
    listeners.forEach((listener) => listener());
  };

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={toggle}
      className="cursor-pointer h-8 w-8"
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
    </Button>
  );
}
