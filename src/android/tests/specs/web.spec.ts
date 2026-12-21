import { test, expect } from "../fixtures/screen.fixture";

test("Asserting Web Screen of WDIO app", async ({ webScreen }) => {
  console.log("WDIO app launched");

  await webScreen.openTab("Webview");
  console.log("Webview tab opened");
  await expect(webScreen.webScreen).toBeVisible();
  console.log("Webscreen is visible");
  
  try{
	  await expect(webScreen.articalHeading).toBeVisible();
	  console.log("Heading is visible");
	} catch(err){
		console.log(`Inside catch()`)
		await webScreen.openTab("Home");
		await webScreen.openTab("Webview");
		await expect(webScreen.articalHeading).toBeVisible();
		console.log("Heading is visible");
	}


  await expect(webScreen.articleBody).toBeVisible();
  console.log("Article body is visible");

  await expect(webScreen.getStartedBtn).toBeVisible();
  console.log("Get started btn is visible");

  await expect(webScreen.searchIcon).toBeVisible();
  console.log("Search icon is visible");

  await expect(webScreen.setUpWithYourAgentBtn).toBeVisible();
  console.log("Setup with your agent btn is visible");

  await expect(webScreen.toggleNavBar).toBeVisible();
  console.log("Toggle nav bar is visible");

  await expect(webScreen.wdioAICopilot).toBeVisible();
  console.log("Wdio ai copilot icon is visible");
});
