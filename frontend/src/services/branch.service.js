import {apiRequest} from "./api.service.js";

export const BranchService = {
  list() {
    return apiRequest("/api/branches");
  },
  get(id) {
    return apiRequest(`/api/branches/${encodeURIComponent(id)}`);
  }
};
