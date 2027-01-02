import {readStore} from "../utils/storage.js";

const SETTINGS_KEY = "ro_settings_v1";

export const RestaurantService = {
  getSettings(fallback) {
    return readStore(SETTINGS_KEY, fallback);
  },
  saveSettings(settings) {
    localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  }
};
