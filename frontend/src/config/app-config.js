const isLocalStaticServer =
  typeof window !== "undefined" &&
  (window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1") &&
  window.location.port !== "3000";

export const APP_CONFIG = Object.freeze({
  apiBaseUrl: isLocalStaticServer ? "http://localhost:3000" : "",
  adminUsername:"admin",
  adminSessionKey:"ro_admin_token_v1",
  socketUrl:"",
  ordersPollIntervalMs:5000
});
