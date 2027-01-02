import {apiRequest} from "./api.service.js";

export const PaymentService = {
  createIntent(payment) {
    return apiRequest("/api/payments", {method:"POST", body:JSON.stringify(payment)});
  },
  get(paymentId) {
    return apiRequest(`/api/payments/${encodeURIComponent(paymentId)}`);
  }
};
