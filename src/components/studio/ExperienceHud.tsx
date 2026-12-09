"use client";

import { useEffect } from "react";
import { Icon } from "@/components/Icon";
import { interactiveAssetsCatalog } from "@/experience/config";
import { useExperienceStore } from "@/experience/store";
import { focusRing } from "@/lib/styles";
import { cn } from "@/lib/utils";

export function ExperienceHud() {
  const ready = useExperienceStore((state) => state.ready);
  const cameraMode = useExperienceStore((state) => state.cameraMode);
  const selectedObjectId = useExperienceStore((state) => state.selectedObjectId);
  const setCameraMode = useExperienceStore((state) => state.setCameraMode);
  const setSelectedObjectId = useExperienceStore((state) => state.setSelectedObjectId);
  const triggerCameraReset = useExperienceStore((state) => state.triggerCameraReset);

  const selectedAsset = selectedObjectId
    ? interactiveAssetsCatalog[selectedObjectId]
    : undefined;

  useEffect(() => {
    if (!selectedObjectId) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedObjectId(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedObjectId, setSelectedObjectId]);

  if (!ready) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-3 sm:p-4 lg:p-6">
      {/* Top-right Mode Switcher */}
      <div className="flex flex-wrap items-center justify-end gap-2">
        <div
          role="group"
          aria-label="Modo de cámara 3D"
          className="pointer-events-auto inline-flex items-center gap-1 rounded-full border border-white/75 bg-ivory/85 p-1 shadow-md backdrop-blur-md"
        >
          <button
            type="button"
            aria-pressed={cameraMode === "guided"}
            onClick={() => setCameraMode("guided")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold transition-colors",
              focusRing,
              cameraMode === "guided"
                ? "bg-graphite text-ivory"
                : "text-graphite hover:bg-soft-gray",
            )}
          >
            <Icon name="videocam" className="text-[14px]" />
            <span>Guiado</span>
          </button>
          <button
            type="button"
            aria-pressed={cameraMode === "explore"}
            onClick={() => setCameraMode("explore")}
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold transition-colors",
              focusRing,
              cameraMode === "explore"
                ? "bg-deep-violet text-white"
                : "text-graphite hover:bg-soft-gray",
            )}
          >
            <Icon name="3d_rotation" className="text-[14px]" />
            <span>Explorar 3D</span>
          </button>
        </div>

        {cameraMode === "explore" ? (
          <button
            type="button"
            onClick={triggerCameraReset}
            className={cn(
              "pointer-events-auto inline-flex items-center gap-1.5 rounded-full border border-white/75 bg-ivory/90 px-3 py-1.5 text-[11px] font-bold text-graphite shadow-md backdrop-blur-md transition-colors hover:bg-white",
              focusRing,
            )}
          >
            <Icon name="restart_alt" className="text-[14px]" />
            <span>Reiniciar vista</span>
          </button>
        ) : null}
      </div>

      {/* Bottom-right Selected Object Info Panel or Subtle Discovery Hint */}
      <div className="flex justify-end">
        {selectedAsset ? (
          <aside
            aria-live="polite"
            className="pointer-events-auto w-full max-w-[310px] rounded-2xl border border-white/80 bg-ivory/92 p-4 text-graphite shadow-xl backdrop-blur-md"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="font-mono text-[10px] font-medium tracking-wider text-deep-violet uppercase">
                {selectedAsset.category}
              </span>
              <button
                type="button"
                aria-label="Cerrar detalle del elemento"
                onClick={() => setSelectedObjectId(null)}
                className={cn(
                  "inline-flex h-6 w-6 items-center justify-center rounded-full bg-soft-gray/80 text-graphite transition-colors hover:bg-soft-gray",
                  focusRing,
                )}
              >
                <Icon name="close" className="text-[14px]" />
              </button>
            </div>
            <h3 className="mt-1 font-display text-[1.15rem] leading-snug font-semibold text-graphite">
              {selectedAsset.label}
            </h3>
            <p className="mt-1.5 font-body text-[13px] leading-relaxed text-light-on-surface-variant">
              {selectedAsset.description}
            </p>
            <div className="mt-3 flex items-center justify-between border-t border-light-outline-variant/50 pt-2.5">
              <a
                href={selectedAsset.sectionHref}
                onClick={() => setSelectedObjectId(null)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full bg-graphite px-3 py-1.5 text-[11px] font-bold text-ivory transition-colors hover:bg-deep-violet",
                  focusRing,
                )}
              >
                <span>Ver sección</span>
                <Icon name="arrow_forward" className="text-[13px]" />
              </a>
              <span className="font-mono text-[10px] text-light-on-surface-variant">
                ESC para salir
              </span>
            </div>
          </aside>
        ) : (
          <div className="hidden items-center gap-2 rounded-full border border-white/70 bg-ivory/80 px-3 py-1.5 text-[11px] font-mono text-graphite shadow-sm backdrop-blur-md sm:inline-flex">
            <span className="h-1.5 w-1.5 rounded-full bg-deep-violet" />
            <span>
              {cameraMode === "explore"
                ? "Arrastra para rotar · Rueda para zoom"
                : "Haz clic en un elemento 3D para inspeccionar"}
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
