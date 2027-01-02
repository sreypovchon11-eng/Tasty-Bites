import {apiRequest} from "./api.service.js";

export const ReportService = {
  getSummary(query = "") {
    const suffix = query ? `?${query}` : "";
    return apiRequest(`/api/reports/summary${suffix}`);
  }
};
