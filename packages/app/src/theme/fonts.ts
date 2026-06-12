import { Platform } from "react-native";

export const appFontFamily =
  Platform.select({
    android: "Sora",
    default: "Sora",
  }) ?? "Sora";
