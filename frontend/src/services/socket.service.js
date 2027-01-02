import {APP_CONFIG} from "../config/app-config.js";

export function connectSocket() {
  if (!APP_CONFIG.socketUrl) throw new Error("Realtime socket URL is not configured.");
  return new WebSocket(APP_CONFIG.socketUrl);
}
