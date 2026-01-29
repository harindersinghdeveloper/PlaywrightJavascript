// AI assisted development
import { Page, Locator } from '@playwright/test';

/**
 * BaseComponent - Base class for reusable UI components
 * Use for: headers, footers, navigation menus, modals, cards, etc.
 */
export abstract class BaseComponent {
  protected readonly page: Page;
  protected readonly root: Locator;

  constructor(page: Page, rootSelector: string) {
    this.page = page;
    this.root = page.locator(rootSelector);
  }

  /**
   * Check if component is visible
   */
  async isVisible(): Promise<boolean> {
    return await this.root.isVisible();
  }

  /**
   * Wait for component to be visible
   */
  async waitForVisible(): Promise<void> {
    await this.root.waitFor({ state: 'visible' });
  }

  /**
   * Wait for component to be hidden
   */
  async waitForHidden(): Promise<void> {
    await this.root.waitFor({ state: 'hidden' });
  }

  /**
   * Get locator relative to component root
   */
  protected getLocator(selector: string): Locator {
    return this.root.locator(selector);
  }
}
