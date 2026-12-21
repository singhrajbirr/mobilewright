// This is base class for Android
import type { Screen } from '@mobilewright/core';

export class BaseScreen {
  constructor(protected readonly screen: Screen) {
  }

  async openTab(name: 'Home' | 'Webview' | 'Login' | 'Forms' | 'Swipe' | 'Drag') {
    await this.screen.getByText(name, { exact: true }).tap();
  }
}