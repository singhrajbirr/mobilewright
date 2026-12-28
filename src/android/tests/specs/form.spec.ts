import { ActiveBtnPopup, DropDownOptions } from "../../../constants/app.enums";
import { test, expect } from "../fixtures/screen.fixture";

test.describe("Login Page Testing", async () => {
	test.beforeEach(async ({ homeScreen }) => {
		console.log("WDIO app launched");
		await homeScreen.homeScreen.waitFor({ state: "visible" });
		await homeScreen.openTab("Forms");
	});
	test("@f1 Asserting user can navigate to form screen", async ({ formScreen }) => {
		// Assert user is on form screen
		await expect(formScreen.formScreen).toBeVisible();
	});

	test("@f2 Assert the text typed in input field displayes as it is in You Typed Field", async ({ formScreen }) => {
		await formScreen.formScreen.waitFor({ state: "visible" });
		const text: string = "This is a very valid text";
		await formScreen.inputField.fill(text);
		await expect(formScreen.youTypedField).toHaveText(text, { ignoreCase: false });
	});

	test("@f3 Assert that the toggle btn works correctly", async ({ formScreen }) => {
		await formScreen.formScreen.waitFor({ state: "visible" });
		await expect(formScreen.switch).not.toBeChecked();
		await expect(formScreen.switchText("ON")).toBeVisible();

		await formScreen.switch.tap();
		await expect(formScreen.switch).toBeChecked();
		await expect(formScreen.switchText("OFF")).toBeVisible();
	});
	test("@f4 Assert drop down functions as intended", async ({ formScreen }) => {
		await formScreen.formScreen.waitFor({ state: "visible" });

		await expect(formScreen.dropDown).toHaveText(DropDownOptions.PLACEHOLDER);

		await formScreen.dropDown.tap();
		await formScreen.dropDownPopupHeading.waitFor({ state: "visible" });

		await expect(formScreen.dropDownOptions(DropDownOptions.APP)).not.toBeChecked();
		await expect(formScreen.dropDownOptions(DropDownOptions.APPIUM)).not.toBeChecked();
		await expect(formScreen.dropDownOptions(DropDownOptions.WEBDRIVER_IO)).not.toBeChecked();

		await formScreen.dropDownOptions(DropDownOptions.APP).tap();
		await formScreen.formScreen.waitFor({ state: "visible" });

		await expect(formScreen.dropDown).toHaveText(DropDownOptions.APP);

		await formScreen.dropDown.tap();
		await formScreen.dropDownPopupHeading.waitFor({ state: "visible" });

		await expect(formScreen.dropDownOptions(DropDownOptions.APP)).toBeChecked();
		await expect(formScreen.dropDownOptions(DropDownOptions.APPIUM)).not.toBeChecked();
		await expect(formScreen.dropDownOptions(DropDownOptions.WEBDRIVER_IO)).not.toBeChecked();
	});

	test("@f5 Assert the buttons work as intended", async ({ formScreen }) => {
		await formScreen.formScreen.waitFor({ state: "visible" });

		await formScreen.activeBtn.tap();

		await expect(formScreen.formScreen).not.toBeVisible();

		await expect(formScreen.selectByText(ActiveBtnPopup.HEADING)).toBeVisible();
		await expect(formScreen.selectByText(ActiveBtnPopup.SUBHEADING)).toBeVisible();
		await expect(formScreen.selectByText(ActiveBtnPopup.ASKLATER)).toBeVisible();
		await expect(formScreen.selectByText(ActiveBtnPopup.CANCEL)).toBeVisible();
		await expect(formScreen.selectByText(ActiveBtnPopup.OK)).toBeVisible();

		await formScreen.selectByText(ActiveBtnPopup.CANCEL).tap();

		await expect(formScreen.formScreen).toBeVisible();

		await formScreen.activeBtn.tap();

		await expect(formScreen.formScreen).not.toBeVisible();

		await expect(formScreen.selectByText(ActiveBtnPopup.HEADING)).toBeVisible();
		await expect(formScreen.selectByText(ActiveBtnPopup.SUBHEADING)).toBeVisible();
		await expect(formScreen.selectByText(ActiveBtnPopup.ASKLATER)).toBeVisible();
		await expect(formScreen.selectByText(ActiveBtnPopup.CANCEL)).toBeVisible();
		await expect(formScreen.selectByText(ActiveBtnPopup.OK)).toBeVisible();

		await formScreen.selectByText(ActiveBtnPopup.ASKLATER).tap();

		await expect(formScreen.formScreen).toBeVisible();

		await formScreen.activeBtn.tap();

		await expect(formScreen.formScreen).not.toBeVisible();

		await expect(formScreen.selectByText(ActiveBtnPopup.HEADING)).toBeVisible();
		await expect(formScreen.selectByText(ActiveBtnPopup.SUBHEADING)).toBeVisible();
		await expect(formScreen.selectByText(ActiveBtnPopup.ASKLATER)).toBeVisible();
		await expect(formScreen.selectByText(ActiveBtnPopup.CANCEL)).toBeVisible();
		await expect(formScreen.selectByText(ActiveBtnPopup.OK)).toBeVisible();

		await formScreen.selectByText(ActiveBtnPopup.OK).tap();

		await expect(formScreen.formScreen).toBeVisible();

		await formScreen.inactiveBtn.tap();
		// Nothing happens
		await expect(formScreen.formScreen).toBeVisible();
	});
});
