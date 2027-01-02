import {APP_CONFIG} from "../config/app-config.js";
import {apiRequest} from "./api.service.js";

export const AuthService = {
  async login(username, password) {
    const result = await apiRequest("/api/login", {
      method:"POST",
      body:JSON.stringify({username, password})
    });
    sessionStorage.setItem(APP_CONFIG.adminSessionKey, result.token);
  },
  logout() {
    sessionStorage.removeItem(APP_CONFIG.adminSessionKey);
  },
  hasSession() {
    return !!sessionStorage.getItem(APP_CONFIG.adminSessionKey);
  }
};
