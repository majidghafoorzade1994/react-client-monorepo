import { createMMKV } from "react-native-mmkv";
import type { AppConfigStorage } from "./storage";

const mmkv = createMMKV({
  id: "app-config-cache",
});

export const configStorage: AppConfigStorage = {
  getString: async (key) => mmkv.getString(key),
  set: async (key, value) => {
    mmkv.set(key, value);
  },
  delete: async (key) => {
    mmkv.remove(key);
  },
};
