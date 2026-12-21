// This is base class for Android
import type { Screen } from '@mobilewright/core';
import { MobileScreen } from '../../../sharedpages/mobile.screen';

export class BaseScreen {
	protected mobile: MobileScreen
  constructor(protected readonly screen: Screen) {
	this.mobile = new MobileScreen(screen)
  }

  async openTab(name: 'Home' | 'Webview' | 'Login' | 'Forms' | 'Swipe' | 'Drag') {
    await this.screen.getByText(name, { exact: true }).tap();
  }
}