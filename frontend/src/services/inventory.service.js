import {apiRequest} from "./api.service.js";

export const InventoryService = {
  list() {
    return apiRequest("/api/inventory");
  }
};
