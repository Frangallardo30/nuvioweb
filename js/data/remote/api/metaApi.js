import { addonRequest } from "../../../core/network/addonRequest.js";

export const MetaApi = {
  async getMeta(url, options = {}) {
    return addonRequest(url, { ...options, resource: "meta" });
  }
};
