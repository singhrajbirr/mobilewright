import { test as base, expect } from "@mobilewright/test";

import { HomeScreen } from "../screenobjects/home.screen";
import { WebScreen } from "../screenobjects/web.screen";

type PageFixtures = {
  homeScreen: HomeScreen;
  webScreen: WebScreen
};

export const test = base.extend<PageFixtures>({
  homeScreen: async ({ screen }, use) => {
    await use(new HomeScreen(screen));
  },
  webScreen: async ({ screen }, use) => {
    await use(new WebScreen(screen));
  },
});

export { expect };
