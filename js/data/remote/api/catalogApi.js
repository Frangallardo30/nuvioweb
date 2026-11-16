import { addonRequest } from "../../../core/network/addonRequest.js";

export const CatalogApi = {
  async getCatalog(url, options = {}) {
    return addonRequest(url, { ...options, resource: "catalog" });
  }
};
