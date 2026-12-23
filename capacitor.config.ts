import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "com.yeojun.bible",
  appName: "삼중 대조 성경",
  webDir: "www",
  server: {
    // TEST ONLY: loads the currently deployed website in the Android WebView.
    // Remove this remote URL and package the local web assets before any store release.
    url: "https://my-hompage-delta.vercel.app",
    cleartext: false,
  },
};

export default config;
