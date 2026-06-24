export function readJson<T>(key: string, fallback: T): T {
  if (import.meta.server)
    return fallback

  try {
    const raw = localStorage.getItem(key)
    return raw === null ? fallback : (JSON.parse(raw) as T)
  }
  catch {
    return fallback
  }
}

export function writeJson(key: string, value: unknown): void {
  if (import.meta.server)
    return

  try {
    localStorage.setItem(key, JSON.stringify(value))
  }
  catch {
    // ignore.
  }
}

export function removeItem(key: string): void {
  if (import.meta.server)
    return

  try {
    localStorage.removeItem(key)
  }
  catch {
    // ignore
  }
}
