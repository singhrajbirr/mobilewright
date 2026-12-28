import { BaseScreen } from "./base.screen";
import type { Screen } from "@mobilewright/core";
export class FormScreen extends BaseScreen {
	constructor(screen: Screen) {
		super(screen);
	}

	readonly formScreen = this.screen.getByRole("list", { name: "Forms-screen" });

	get inputField() {
		return this.screen.getByTestId("RNE__Input__text-input");
	}

	get youTypedField() {
		return this.screen.getByRole("text", { name: "input-text-result" });
	}

	get switch() {
		return this.screen.getByRole("switch", { name: "switch" });
	}

	switchText(txt: "OFF" | "ON") {
		return this.screen.getByText(`Click to turn the switch ${txt}`);
	}

	get dropDown() {
		return this.screen.getByTestId("android:id/text1");
	}

	get dropDownPopupHeading() {
		return this.screen.getByText("Select an item...");
	}

	dropDownOptions(option: "webdriver.io is awesome" | "Appium is awesome" | "This app is awesome") {
		return this.screen.getByText(option);
	}

	get activeBtn() {
		return this.screen.getByRole("text", { name: "Active" });
	}

	get inactiveBtn() {
		return this.screen.getByRole("text", { name: "Inactive" });
	}
}
