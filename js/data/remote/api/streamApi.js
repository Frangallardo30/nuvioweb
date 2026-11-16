import { addonRequest } from "../../../core/network/addonRequest.js";

export const StreamApi = {
  async getStreams(url, options = {}) {
    return addonRequest(url, { ...options, resource: "streams" });
  }
};
