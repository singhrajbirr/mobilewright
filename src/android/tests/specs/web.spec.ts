import { test, expect } from "../fixtures/screen.fixture";

test("Asserting Web Screen of WDIO app", async ({ webScreen }) => {
  console.log("WDIO app launched");

  await webScreen.openTab("Webview");
  
  await expect(webScreen.webScreen).toBeVisible();
  console.log("Webscreen is visible");
});
