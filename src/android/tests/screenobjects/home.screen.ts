import { BaseScreen } from "./base.screen";

export class HomeScreen extends BaseScreen {
	readonly homeScreen = this.screen.getByLabel('Home-screen');
	readonly wdioBotLogo = this.screen.getByType('android.widget.ImageView');
	readonly wdioHeadingText = this.screen.getByText('WEBDRIVER');
	readonly subTextOnHomeScreen = this.screen.getByText('Demo app for the appium-boilerplate');
	readonly support = this.screen.getByText('Support');
}
