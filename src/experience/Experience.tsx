"use client";

import dynamic from "next/dynamic";
import { ExperienceFallback } from "@/experience/ExperienceFallback";

const ExperienceCanvas = dynamic(
  () =>
    import("@/experience/ExperienceCanvas").then((module) => module.ExperienceCanvas),
  {
    ssr: false,
    loading: () => <ExperienceFallback />,
  },
);

type ExperienceProps = {
  className?: string;
};

export function Experience({ className }: ExperienceProps) {
  return <ExperienceCanvas className={className} />;
}
