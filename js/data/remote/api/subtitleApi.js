import { addonRequest } from "../../../core/network/addonRequest.js";

export const SubtitleApi = {
  async getSubtitles(url, options = {}) {
    return addonRequest(url, { ...options, resource: "subtitles" });
  }
};
