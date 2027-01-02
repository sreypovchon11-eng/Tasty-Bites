import {apiRequest} from "./api.service.js";

export const TableService = {
  list(branchId) {
    const query = branchId ? `?branchId=${encodeURIComponent(branchId)}` : "";
    return apiRequest(`/api/tables${query}`);
  }
};
