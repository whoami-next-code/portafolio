const WINDOW_MS = 60_000;
const MAX_PER_KEY = 5;
const MAX_GLOBAL = 30;
const MAX_CONCURRENT = 3;
const MAX_KEYS = 5000;

const hits = new Map<string, number[]>();
let globalHits: number[] = [];
let active = 0;

function sweep(now: number) {
  for (const [k, v] of hits) {
    if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  }
}

// Límite en memoria: protege cada instancia, no es global en despliegues serverless.
// El tope global acota el gasto aunque el cliente varíe la clave (IP).
export function acquire(key: string): boolean {
  const now = Date.now();
  globalHits = globalHits.filter((t) => now - t < WINDOW_MS);
  if (globalHits.length >= MAX_GLOBAL || active >= MAX_CONCURRENT) {
    return false;
  }

  if (hits.size >= MAX_KEYS && !hits.has(key)) sweep(now);
  if (hits.size >= MAX_KEYS && !hits.has(key)) return false;

  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_PER_KEY) {
    hits.set(key, recent);
    return false;
  }

  recent.push(now);
  hits.set(key, recent);
  globalHits.push(now);
  active += 1;
  return true;
}

export function release() {
  active = Math.max(0, active - 1);
}
