import { test as base, expect } from "@mobilewright/test";

import { HomeScreen } from "../screenobjects/home.screen";
import { WebScreen } from "../screenobjects/web.screen";
import { LoginScreen } from "../screenobjects/login.screen";
import { FormScreen } from "../screenobjects/form.screen";
import { SwipeScreen } from "../screenobjects/swipe.screen";

type PageFixtures = {
	homeScreen: HomeScreen;
	webScreen: WebScreen;
	loginScreen: LoginScreen;
	formScreen: FormScreen;
	swipeScreen: SwipeScreen;
};

export const test = base.extend<PageFixtures>({
	homeScreen: async ({ screen }, use) => {
		await use(new HomeScreen(screen));
	},
	webScreen: async ({ screen }, use) => {
		await use(new WebScreen(screen));
	},
	loginScreen: async ({ screen }, use) => {
		await use(new LoginScreen(screen));
	},
	formScreen: async ({ screen }, use) => {
		await use(new FormScreen(screen));
	},
	swipeScreen: async ({ screen }, use) => {
		await use(new SwipeScreen(screen));
	},
});

export { expect };
