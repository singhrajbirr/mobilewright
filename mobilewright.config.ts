import { defineConfig } from "mobilewright";

export default defineConfig({
  platform: "android",
  bundleId: "com.wdiodemoapp",
  deviceId: "Pixel_6",
  deviceType: "emulator",

  // Reporting
  reporter: "html",

  // Fresh app launch before every test
  autoAppLaunch: true,
  // installApps: '/Users/parteekgoel/Downloads/android.wdio.native.app.v2.2.0.apk',
  viewTree: "on-failure",

  timeout: 30_000,

  use: {
    screenshot: "only-on-failure",
    // viewTree: 'on-failure',
  },
});
