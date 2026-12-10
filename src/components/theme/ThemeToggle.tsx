"use client";

import { useEffect, useState } from "react";
import { Icon } from "@/components/Icon";
import {
  applyTheme,
  resolveTheme,
  THEME_STORAGE_KEY,
  type ThemeMode,
} from "@/lib/theme";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

type ThemeToggleProps = {
  className?: string;
};

export function ThemeToggle({ className }: ThemeToggleProps) {
  const [theme, setTheme] = useState<ThemeMode>("dark");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const initial = resolveTheme();
    applyTheme(initial);
    setTheme(initial);
    setReady(true);
  }, []);

  function toggle() {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    applyTheme(next);
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
    setTheme(next);
  }

  const label =
    theme === "dark" ? "Cambiar a tema claro" : "Cambiar a tema oscuro";

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={toggle}
      className={cn(
        "inline-flex h-10 w-10 items-center justify-center rounded-full border border-cream/30 bg-night-soft text-ivory transition-colors hover:border-violet-soft/50 hover:text-violet-soft",
        focusRing,
        !ready && "opacity-0",
        className,
      )}
    >
      <Icon
        name={theme === "dark" ? "light_mode" : "dark_mode"}
        className="text-[18px]"
      />
    </button>
  );
}