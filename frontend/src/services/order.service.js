import {apiRequest} from "./api.service.js";

export const OrderApi = {
  async list() {
    return (await apiRequest("/api/orders")).orders;
  },
  async create(order) {
    return (await apiRequest("/api/orders", {
      method:"POST",
      body:JSON.stringify(order)
    })).order;
  },
  async save(orders) {
    return (await apiRequest("/api/orders", {
      method:"PUT",
      body:JSON.stringify(orders)
    })).orders;
  }
};
