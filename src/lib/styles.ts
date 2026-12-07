export const focusRing =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-muted-violet";

export const btnPrimary = `inline-flex items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 text-light-on-primary shadow-md transition-transform duration-state-change ease-state-change hover:-translate-y-0.5 hover:bg-light-primary-container ${focusRing}`;

export const btnSecondary = `inline-flex items-center justify-center gap-2 rounded-full border border-light-outline-variant bg-light-surface-container-lowest/85 px-6 py-3 text-light-on-surface backdrop-blur-md transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-high ${focusRing}`;

export const btnGhost = `inline-flex items-center justify-center gap-2.5 rounded-full border border-light-outline-variant bg-light-surface-container-low px-6 py-3 text-light-on-surface transition-colors duration-state-change ease-state-change hover:bg-light-surface-container-high ${focusRing}`;

export const panel =
  "rounded-2xl border border-light-outline-variant/60 backdrop-blur-md";
