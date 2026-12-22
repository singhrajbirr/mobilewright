import { BaseScreen } from "./base.screen";
import type { Screen } from "@mobilewright/core";
export class LoginScreen extends BaseScreen {
  constructor(screen: Screen) {
    super(screen);
  }
  readonly loginScreen = this.screen.getByLabel("Login-screen");

  get loginSignUpHeading() {
    return this.screen.getByText("Login / Sign up Form");
  }

  get emailField() {
    return this.screen.getByLabel("input-email");
  }

  get passwordField() {
    return this.screen.getByLabel("input-password");
  }

  get confirmPasswordField() {
    return this.screen.getByLabel("input-repeat-password");
  }

  get loginBtn() {
    return this.screen.getByLabel("button-LOGIN");
  }

  get signupBtn() {
    return this.screen.getByLabel("button-SIGN UP");
  }

  get successPopup() {
    return this.screen.getByText("Success");
  }

  get successMsg() {
    return this.screen.getByText("You are logged in!");
  }

  get okBtn() {
    return this.screen.getByRole("button", { name: "OK" });
  }

  get invalidEmailMsg() {
    return this.screen.getByText("Please enter a valid email address");
  }

  get invalidPasswordMsg() {
    return this.screen.getByText("Please enter at least 8 characters");
  }
}
