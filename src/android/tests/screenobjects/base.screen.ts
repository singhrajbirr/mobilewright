// This is base class for Android
import type { Screen } from "@mobilewright/core";

export class BaseScreen {
	constructor(protected readonly screen: Screen) {}

	get homeTab() {
		return this.screen.getByText("Home");
	}
	get webtTab() {
		return this.screen.getByText("Webview");
	}
	get loginTab() {
		return this.screen.getByText("Login");
	}
	get formsTab() {
		return this.screen.getByText("Forms");
	}
	get swipeTab() {
		return this.screen.getByText("Swipe");
	}
	get dragTab() {
		return this.screen.getByText("Drag");
	}
	get menuTab() {
		return this.screen.getByText("Menu");
	}

	async openTab(name: "Home" | "Webview" | "Login" | "Forms" | "Swipe" | "Drag" | "Menu") {
		await this.screen.getByText(name, { exact: true }).tap();
	}

	selectByText(text: string) {
		return this.screen.getByText(text);
	}
}
