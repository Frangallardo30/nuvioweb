const NUVE_HOST = "plus.nuvehub.app";

export async function resolveNuvePauseClipUrl(sourceUrl, { signal, fetcher = fetch } = {}) {
  let source;
  try {
    source = new URL(sourceUrl);
  } catch {
    return null;
  }
  if (source.protocol !== "https:" || source.hostname !== NUVE_HOST || signal?.aborted) {
    return null;
  }

  const request = new AbortController();
  const abort = () => request.abort();
  signal?.addEventListener("abort", abort, { once: true });
  const timeout = setTimeout(abort, 2500);
  let response;
  try {
    response = await fetcher(source.href, {
      headers: { Range: "bytes=0-0" },
      credentials: "omit",
      cache: "no-store",
      signal: request.signal
    });
    if (!response.ok || !response.redirected || request.signal.aborted) return null;
    const destination = new URL(response.url);
    return destination.protocol === "https:" &&
      destination.hostname === NUVE_HOST &&
      destination.pathname.endsWith("/gratuito-pausado.mp4")
      ? destination.href
      : null;
  } catch {
    return null;
  } finally {
    clearTimeout(timeout);
    signal?.removeEventListener("abort", abort);
    if (response?.body) void response.body.cancel().catch(() => {});
  }
}
