// AI assisted development
import { Page, Locator, expect } from '@playwright/test';
import { TestConfig } from '../config/test-config';

/**
 * WaitHelper - Advanced waiting utilities
 */
export class WaitHelper {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  /**
   * Wait for element to be visible
   */
  async forVisible(locator: Locator, timeout = TestConfig.timeouts.default): Promise<void> {
    await locator.waitFor({ state: 'visible', timeout });
  }

  /**
   * Wait for element to be hidden
   */
  async forHidden(locator: Locator, timeout = TestConfig.timeouts.default): Promise<void> {
    await locator.waitFor({ state: 'hidden', timeout });
  }

  /**
   * Wait for element to be attached to DOM
   */
  async forAttached(locator: Locator, timeout = TestConfig.timeouts.default): Promise<void> {
    await locator.waitFor({ state: 'attached', timeout });
  }

  /**
   * Wait for element to be detached from DOM
   */
  async forDetached(locator: Locator, timeout = TestConfig.timeouts.default): Promise<void> {
    await locator.waitFor({ state: 'detached', timeout });
  }

  /**
   * Wait for URL to contain specific path
   */
  async forUrlContains(path: string, timeout = TestConfig.timeouts.navigation): Promise<void> {
    await this.page.waitForURL(`**${path}**`, { timeout });
  }

  /**
   * Wait for URL to match exactly
   */
  async forUrl(url: string, timeout = TestConfig.timeouts.navigation): Promise<void> {
    await this.page.waitForURL(url, { timeout });
  }

  /**
   * Wait for network to be idle
   */
  async forNetworkIdle(timeout = TestConfig.timeouts.navigation): Promise<void> {
    await this.page.waitForLoadState('networkidle', { timeout });
  }

  /**
   * Wait for DOM content to be loaded
   */
  async forDomContentLoaded(timeout = TestConfig.timeouts.navigation): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded', { timeout });
  }

  /**
   * Wait for page load complete
   */
  async forPageLoad(timeout = TestConfig.timeouts.navigation): Promise<void> {
    await this.page.waitForLoadState('load', { timeout });
  }

  /**
   * Wait for text to appear on page
   */
  async forText(text: string, timeout = TestConfig.timeouts.default): Promise<void> {
    await expect(this.page.getByText(text)).toBeVisible({ timeout });
  }

  /**
   * Wait for text to disappear from page
   */
  async forTextGone(text: string, timeout = TestConfig.timeouts.default): Promise<void> {
    await expect(this.page.getByText(text)).toBeHidden({ timeout });
  }

  /**
   * Wait for specific API response
   */
  async forResponse(
    urlPattern: string | RegExp,
    timeout = TestConfig.timeouts.default
  ): Promise<void> {
    await this.page.waitForResponse(urlPattern, { timeout });
  }

  /**
   * Wait with polling until condition is true
   */
  async until(
    condition: () => Promise<boolean>,
    options: { timeout?: number; interval?: number } = {}
  ): Promise<void> {
    const { timeout = TestConfig.timeouts.default, interval = 100 } = options;
    const startTime = Date.now();

    while (Date.now() - startTime < timeout) {
      if (await condition()) {
        return;
      }
      await this.page.waitForTimeout(interval);
    }

    throw new Error(`Condition not met within ${timeout}ms`);
  }

  /**
   * Wait for element count to match
   */
  async forElementCount(
    locator: Locator,
    count: number,
    timeout = TestConfig.timeouts.default
  ): Promise<void> {
    await expect(locator).toHaveCount(count, { timeout });
  }

  /**
   * Wait for element to have specific attribute value
   */
  async forAttribute(
    locator: Locator,
    attribute: string,
    value: string,
    timeout = TestConfig.timeouts.default
  ): Promise<void> {
    await expect(locator).toHaveAttribute(attribute, value, { timeout });
  }
}
