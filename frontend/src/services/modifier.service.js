import {apiRequest} from "./api.service.js";

export const ModifierService = {
  list() {
    return apiRequest("/api/modifiers");
  },
  getForMenuItem(menuItemId) {
    return apiRequest(`/api/menu/${encodeURIComponent(menuItemId)}/modifiers`);
  }
};
