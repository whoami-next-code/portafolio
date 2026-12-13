const WINDOW_MS = 60_000;
const MAX_REQUESTS = 5;
const MAX_CONCURRENT = 3;

const hits = new Map<string, number[]>();
let active = 0;

// Límite en memoria: protege cada instancia, no es global en despliegues serverless.
export function acquire(key: string): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < WINDOW_MS);
  if (recent.length >= MAX_REQUESTS || active >= MAX_CONCURRENT) {
    hits.set(key, recent);
    return false;
  }
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) {
    for (const [k, v] of hits) {
      if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
    }
  }
  active += 1;
  return true;
}

export function release() {
  active = Math.max(0, active - 1);
}
