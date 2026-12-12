/** GET a URL and succeed on any 2xx. Used for LiveKit and the AI service. */
export async function probeHttp(url: string, timeoutMs = 2_000): Promise<string> {
  const res = await fetch(url, { signal: AbortSignal.timeout(timeoutMs) });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return `HTTP ${res.status}`;
}

/** LiveKit serves plain HTTP on the same port as its WebSocket signalling. */
export function livekitHttpUrl(wsUrl: string): string {
  return wsUrl.replace(/^ws(s?):\/\//, 'http$1://');
}
