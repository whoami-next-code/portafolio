"use client";

import { useState } from "react";
import { Icon } from "@/components/Icon";
import { Logo } from "@/components/navigation/Logo";
import { navLinks, whatsappHref } from "@/lib/content";
import { useExperienceStore } from "@/experience/store";
import { btnPrimary, focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function Header() {
  const [open, setOpen] = useState(false);
  const activeSection = useExperienceStore((state) => state.activeSection);

  return (
    <header className="sticky top-4 z-50 mx-auto w-full max-w-[1360px] md:top-6">
      <nav
        aria-label="Navegación principal"
        className="flex items-center justify-between gap-4 rounded-full border border-light-outline-variant/60 bg-light-surface-container-lowest/85 px-4 py-2.5 shadow-sm backdrop-blur-md md:px-6 md:py-3"
      >
        <a
          href="#inicio"
          className={cn(
            "flex items-center gap-2.5 rounded-full px-1",
            focusRing,
          )}
        >
          <Logo />
          <span className="font-title text-title-md font-bold tracking-tight text-light-on-surface">
            WhoAmI
          </span>
        </a>

        <div className="hidden items-center gap-7 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={cn(
                "font-label text-label-lg font-bold transition-colors duration-state-change",
                link.href === `#${activeSection}`
                  ? "text-light-on-surface hover:text-light-secondary"
                  : "text-light-on-surface-variant hover:text-light-on-surface",
              )}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(btnPrimary, "max-sm:!hidden shadow-none")}
          >
            <span className="font-label text-label-lg font-bold">
              Escribir por WhatsApp
            </span>
          </a>
          <button
            type="button"
            aria-label={open ? "Cerrar menú de navegación" : "Abrir menú de navegación"}
            aria-expanded={open}
            aria-controls="mobile-menu-panel"
            onClick={() => setOpen((value) => !value)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant/70 bg-light-surface-container-low text-light-on-surface transition-colors duration-state-change hover:bg-light-surface-container-high lg:hidden"
          >
            <Icon name={open ? "close" : "menu"} className="text-title-md" />
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu-panel"
        hidden={!open}
        className="mt-3 rounded-xl border border-light-outline-variant/70 bg-light-surface-container-lowest/95 p-6 shadow-lg backdrop-blur-md lg:!hidden"
      >
        <div className="flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className={cn(
                "py-1 font-title text-title-md font-bold",
                link.href === `#${activeSection}`
                  ? "text-light-on-surface"
                  : "text-light-on-surface-variant",
              )}
            >
              {link.label}
            </a>
          ))}
          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={cn(btnPrimary, "mt-2 shadow-none")}
          >
            <span className="font-label text-label-lg font-bold">
              Escribir por WhatsApp
            </span>
          </a>
        </div>
      </div>
    </header>
  );
}
