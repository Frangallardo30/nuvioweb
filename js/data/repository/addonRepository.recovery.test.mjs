import test from "node:test";
import assert from "node:assert/strict";
import { AddonRepository } from "./addonRepository.js";
import { AddonApi } from "../remote/api/addonApi.js";

test("a temporarily unavailable provider returns after the failure cache expires", async (t) => {
  let now = 0;
  let requests = 0;
  const repo = new AddonRepository({ now: () => now, failureCacheMs: 15000 });
  repo.getInstalledAddonUrls = () => ["https://addon.test"];
  repo.getAddonEnabledStates = () => ({});
  repo.getAddonDisplayNameOverrides = () => ({});
  repo.getAddonDisplayNameOverride = () => "";
  repo.getActiveStorageProfileId = () => "1";
  t.mock.method(AddonApi, "getManifest", async () => {
    requests++;
    if (requests === 1) throw new TypeError("Temporary network failure");
    return {
      id: "addon.test",
      name: "Recovered provider",
      version: "1.0.0",
      resources: ["stream"],
      types: ["movie"],
      catalogs: []
    };
  });

  assert.deepEqual(await repo.getInstalledAddons(), []);
  assert.equal(repo.getConfiguredAddons()[0].runtimeStatus, "unavailable");
  now = 14999;
  assert.deepEqual(await repo.getInstalledAddons(), []);
  assert.equal(requests, 1, "do not hammer an unavailable provider");
  now = 15000;
  const [first, second] = await Promise.all([repo.getInstalledAddons(), repo.getInstalledAddons()]);
  assert.equal(first[0].name, "Recovered provider");
  assert.equal(second[0].name, "Recovered provider");
  assert.equal(requests, 2, "concurrent refreshes share one manifest request");
  assert.equal(repo.manifestErrorCache.size, 0);
});

test("manual refresh retries a failed provider immediately", async (t) => {
  const repo = new AddonRepository({ now: () => 0 });
  repo.getAddonDisplayNameOverride = () => "";
  let requests = 0;
  t.mock.method(AddonApi, "getManifest", async () => {
    requests++;
    if (requests === 1) throw new TypeError("Offline");
    return { id: "addon.test", name: "Recovered", resources: [], types: [], catalogs: [] };
  });
  assert.equal(
    (await repo.fetchAddon("https://addon.test", { preferCache: true })).status,
    "error"
  );
  assert.equal((await repo.fetchAddon("https://addon.test", { force: true })).status, "success");
  assert.equal(requests, 2);
});
