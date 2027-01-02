import {readStore} from "../utils/storage.js";

const PROFILE_KEY = "ro_profiles_v1";

export const UserService = {
  getProfiles() {
    return readStore(PROFILE_KEY, {});
  },
  saveProfiles(profiles) {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(profiles));
  }
};
