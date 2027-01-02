import {apiRequest} from "./api.service.js";

export const CategoryService = {
  list() {
    return apiRequest("/api/categories");
  }
};
