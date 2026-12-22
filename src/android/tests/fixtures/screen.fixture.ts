import { test as base, expect } from "@mobilewright/test";

import { HomeScreen } from "../screenobjects/home.screen";
import { WebScreen } from "../screenobjects/web.screen";
import { LoginScreen } from "../screenobjects/login.screen";

type PageFixtures = {
  homeScreen: HomeScreen;
  webScreen: WebScreen
  loginScreen: LoginScreen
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
});

export { expect };
