import { test, expect } from "../fixtures/screen.fixture";
import dotenv from "dotenv";

dotenv.config();

test.describe("Login Page Testing", async () => {
	test("Asserting Success Popup Appears for successfull login & clicking OK closes the popup", async ({ loginScreen, homeScreen }) => {
		console.log("WDIO app launched");

		await homeScreen.homeScreen.waitFor({ state: "visible" });
		await loginScreen.openTab("Login");

		await expect(loginScreen.loginScreen).toBeVisible({ timeout: 20000 });
		console.log("Login screen is visible");

		const validEmail: string = process.env.VALID_EMAIL!;
		const validPassword: string = process.env.VALID_PASSWORD!;

		await loginScreen.emailField.fill(validEmail);
		await loginScreen.passwordField.fill(validPassword);

		await loginScreen.loginBtn.tap();

		await expect(loginScreen.successPopup).toBeVisible({ timeout: 20000 });
		await expect(loginScreen.successMsg).toBeVisible();
		await loginScreen.okBtn.tap();

		await expect(loginScreen.successPopup).not.toBeVisible();
	});

	test("Login with only invalid mail", async ({ homeScreen, loginScreen }) => {
		console.log("WDIO app launched");

		await homeScreen.homeScreen.waitFor({ state: "visible" });
		await loginScreen.openTab("Login");

		await expect(loginScreen.loginScreen).toBeVisible({ timeout: 20000 });
		console.log("Login screen is visible");

		const invalidEmail: string = process.env.INVALID_EMAIL!;
		const validPassword: string = process.env.VALID_PASSWORD!;

		await loginScreen.emailField.fill(invalidEmail);
		await loginScreen.passwordField.fill(validPassword);

		await loginScreen.loginBtn.tap();

		await expect(loginScreen.invalidEmailMsg).toBeVisible();
		await expect(loginScreen.invalidPasswordMsg).not.toBeVisible();
	});
	test("Login with only invalid password", async ({ homeScreen, loginScreen }) => {
		console.log("WDIO app launched");

		await homeScreen.homeScreen.waitFor({ state: "visible" });
		await loginScreen.openTab("Login");

		await expect(loginScreen.loginScreen).toBeVisible({ timeout: 20000 });
		console.log("Login screen is visible");

		const validEmail: string = process.env.VALID_EMAIL!;
		const invalidPassword: string = process.env.INVALID_PASSWORD!;

		await loginScreen.emailField.fill(validEmail);
		await loginScreen.passwordField.fill(invalidPassword);

		await loginScreen.loginBtn.tap();

		await expect(loginScreen.invalidEmailMsg).not.toBeVisible();
		await expect(loginScreen.invalidPasswordMsg).toBeVisible();
	});

	test("Login with both invalid mail and password", async ({ homeScreen, loginScreen }) => {
		console.log("WDIO app launched");

		await homeScreen.homeScreen.waitFor({ state: "visible" });
		await loginScreen.openTab("Login");

		await expect(loginScreen.loginScreen).toBeVisible({ timeout: 20000 });
		console.log("Login screen is visible");

		const invalidEmail: string = process.env.INVALID_EMAIL!;
		const invalidPassword: string = process.env.INVALID_PASSWORD!;

		await loginScreen.emailField.fill(invalidEmail);
		await loginScreen.passwordField.fill(invalidPassword);

		await loginScreen.loginBtn.tap();

		await expect(loginScreen.invalidEmailMsg).toBeVisible();
		await expect(loginScreen.invalidPasswordMsg).toBeVisible();
	});
});
