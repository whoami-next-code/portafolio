import Image from "next/image";

export function ExperienceFallback({ label = "Cargando escena 3D..." }: { label?: string }) {
  return (
    <div
      className="relative h-full w-full overflow-hidden bg-warm-beige"
      aria-hidden="true"
    >
      <Image
        src="/images/studio/recurso.jpeg"
        alt=""
        fill
        priority
        sizes="(max-width: 1023px) 100vw, 66vw"
        className="object-cover object-center opacity-90"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-ivory/80 via-ivory/25 to-transparent" />

      {/* Layered studio cutouts animating subtly while WebGL initializes or as fallback */}
      <div className="animate-float-slow pointer-events-none absolute top-[14%] right-[24%] w-[26%] max-w-[190px] drop-shadow-xl">
        <Image
          src="/images/elements/monitor.png"
          alt=""
          width={288}
          height={282}
          className="h-auto w-full"
        />
      </div>
      <div className="animate-float-gentle pointer-events-none absolute right-[10%] bottom-[16%] w-[22%] max-w-[160px] drop-shadow-xl">
        <Image
          src="/images/elements/laptop.png"
          alt=""
          width={276}
          height={218}
          className="h-auto w-full"
        />
      </div>
      <div className="animate-float-slow pointer-events-none absolute right-[30%] bottom-[12%] w-[16%] max-w-[120px] drop-shadow-lg">
        <Image
          src="/images/elements/panel-ai.png"
          alt=""
          width={162}
          height={154}
          className="h-auto w-full"
        />
      </div>

      <div className="absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full border border-white/60 bg-ivory/85 px-3 py-1.5 text-[11px] font-mono text-graphite shadow-sm backdrop-blur-md">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-deep-violet" />
        <span>{label}</span>
      </div>
    </div>
  );
}
