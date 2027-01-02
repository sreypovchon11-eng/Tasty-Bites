import {APP_CONFIG} from "../config/app-config.js";

export async function apiRequest(path, options = {}) {
  const headers = new Headers(options.headers || {});
  headers.set("Content-Type", "application/json");
  const token = sessionStorage.getItem(APP_CONFIG.adminSessionKey);
  if (token) headers.set("Authorization", `Bearer ${token}`);

  const response = await fetch(`${APP_CONFIG.apiBaseUrl}${path}`, {...options, headers});
  const isJson = response.headers.get("content-type")?.includes("application/json");
  const result = isJson ? await response.json() : null;
  if (!response.ok) throw new Error(result?.error || `The server request failed (${response.status}).`);
  if (!result) throw new Error("The server returned an invalid response.");
  return result;
}
