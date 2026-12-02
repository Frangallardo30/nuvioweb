import assert from "node:assert/strict";
import test from "node:test";
import { isNuveFreeAccessPaused } from "./nuveFreeAccess.js";

const source = "https://plus.nuvehub.app/source";
const paused = "https://plus.nuvehub.app/notice/gratuito-pausado.mp4";

test("recognizes Nuve's paused-access redirect and releases the response body", async () => {
  let cancelled = false;
  const result = await isNuveFreeAccessPaused(source, {
    fetcher: async (url, options) => {
      assert.equal(url, source);
      assert.equal(options.headers.Range, "bytes=0-0");
      assert.equal(options.credentials, "omit");
      return {
        ok: true,
        redirected: true,
        url: paused,
        body: new ReadableStream({
          cancel() {
            cancelled = true;
          }
        })
      };
    }
  });
  assert.equal(result, true);
  assert.equal(cancelled, true);
});

test("keeps ordinary redirects, network failures, and other providers on the normal playback path", async () => {
  for (const response of [
    { ok: true, redirected: false, url: paused },
    { ok: true, redirected: true, url: source },
    { ok: true, redirected: true, url: "https://other.test/gratuito-pausado.mp4" },
    { ok: false, redirected: true, url: paused }
  ]) {
    assert.equal(await isNuveFreeAccessPaused(source, { fetcher: async () => response }), false);
  }
  assert.equal(
    await isNuveFreeAccessPaused(source, {
      fetcher: async () => {
        throw new TypeError("Failed to fetch");
      }
    }),
    false
  );
  let called = false;
  const fetcher = async () => {
    called = true;
  };
  assert.equal(await isNuveFreeAccessPaused("https://other.test/source", { fetcher }), false);
  assert.equal(
    await isNuveFreeAccessPaused(source, { fetcher, signal: AbortSignal.abort() }),
    false
  );
  assert.equal(called, false);
});
