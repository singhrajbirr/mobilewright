import { BaseScreen } from "./base.screen";
import type { Screen } from "@mobilewright/core";
export class WebScreen extends BaseScreen {
  constructor(screen: Screen) {
    super(screen);
  }
  readonly webScreen = this.screen.getByTestId(
    "com.wdiodemoapp:id/action_bar_root",
  );

  readonly articalHeading = this.screen.getByText(
    "One framework to test every platform your users are on",
  );

  readonly articleBody = this.screen.getByText(
    "Browsers, native and hybrid mobile apps, desktop apps, VS Code extensions and visual regressions, all with one API. Built on web standards, openly governed, and ready for your coding agent.",
  );

  readonly toggleNavBar = this.screen.getByText("Toggle navigation bar");

  readonly searchIcon = this.screen.getByText("Search (Ctrl+K)");

  readonly wdioAICopilot = this.screen.getByText("WebdriverIO AI Copilot");

  readonly getStartedBtn = this.screen.getByText("Get Started");

  readonly setUpWithYourAgentBtn = this.screen.getByText(
    "Set up with your agent",
  );
}
