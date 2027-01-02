import {apiRequest} from "./api.service.js";

export const KitchenService = {
  listOrders() {
    return apiRequest("/api/kitchen/orders");
  },
  updateOrder(orderId, changes) {
    return apiRequest(`/api/kitchen/orders/${encodeURIComponent(orderId)}`, {
      method:"PATCH",
      body:JSON.stringify(changes)
    });
  }
};
