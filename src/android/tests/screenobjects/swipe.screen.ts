import { BaseScreen } from "./base.screen";
import type { Screen } from "@mobilewright/core";
export class SwipeScreen extends BaseScreen {
	constructor(screen: Screen) {
		super(screen);
	}

	get swipeScreen() {
		return this.screen.getByLabel("Swipe-screen");
	}

	get swipeHorizontalLable() {
		return this.screen.getByText("Swipe horizontal");
	}

	get swipeVerticalLabel() {
		return this.screen.getByText("Or swipe vertical to find what I'm hiding.");
	}

	get carousel() {
		return this.screen.getByTestId("Carousel");
	}

	get wdioLogo() {
		return this.screen.getByRole("image", { name: "WebdriverIO logo" });
	}

	get youFoundMeText() {
		return this.screen.getByText("You found me!!!");
	}

	async swipeUp() {
		await this.screen.swipe("up");
	}

	async swipeDown() {
		await this.screen.swipe("down");
	}
}
