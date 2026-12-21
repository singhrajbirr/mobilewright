import { test, expect } from "../fixtures/screen.fixture";

test("Asserting Home Screen of Wdio App", async ({ screen, homeScreen }) => {
  console.log("WDIO app launched");

  expect(await screen.keyboard.isVisible()).toBeFalsy();
  await screen.swipe("up");
  // Verify the home screen
  await expect(homeScreen.homeScreen).toBeVisible();
  console.log("Home Screen Visible");

  // Verify the WDIO logo is visible
  await expect(homeScreen.wdioBotLogo).toBeVisible();
  console.log("WDIO log is visible");

  // Verify the WEBDRIVER text is visible
  await expect(homeScreen.wdioHeadingText).toBeVisible();
  console.log("WEBDRIVER text is visible");

  // Verify the subtext is visible and is "Demo app for the appium-boilerplate"
  await expect(homeScreen.subTextOnHomeScreen).toHaveText(
    "Demo app for the appium-boilerplate",
  );
  console.log("Sub Text is visible");

  // Verify the "Support" text is visible
  await expect(homeScreen.support).toHaveText("Support", { ignoreCase: false });
  console.log("Support Text is visible");
});
