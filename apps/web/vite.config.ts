import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";

const reactNativeWebPath = path.resolve(
  __dirname,
  "../../node_modules/react-native-web",
);
const safeAreaContextPath = path.resolve(
  __dirname,
  "../../node_modules/react-native-safe-area-context/lib/module",
);

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@react-native-vector-icons/lucide": path.resolve(
        __dirname,
        "./src/vendor/react-native-vector-icons/lucide.tsx",
      ),
      "lucide-react-native": "lucide-react",
      "@repo/app": path.resolve(__dirname, "../../packages/app/src"),
      "@repo/config": path.resolve(__dirname, "../../packages/config/src"),
      "@shared": path.resolve(__dirname, "../../packages/app/src"),
      "react-native-safe-area-context/lib/module/NativeSafeAreaProvider":
        path.resolve(safeAreaContextPath, "NativeSafeAreaProvider.web.js"),
      "react-native-safe-area-context/lib/module/SafeAreaView": path.resolve(
        safeAreaContextPath,
        "SafeAreaView.web.js",
      ),
      "react-native": reactNativeWebPath,
    },
    extensions: [
      ".web.tsx",
      ".web.ts",
      ".web.jsx",
      ".web.js",
      ".tsx",
      ".ts",
      ".jsx",
      ".js",
      ".json",
    ],
  },
  optimizeDeps: {
    exclude: ["react-native-safe-area-context"],
  },
  server: {
    headers: {
      "Cache-Control": "no-store",
    },
    fs: {
      allow: ["../.."],
    },
  },
  preview: {
    headers: {
      "Cache-Control": "no-store",
    },
  },
});
