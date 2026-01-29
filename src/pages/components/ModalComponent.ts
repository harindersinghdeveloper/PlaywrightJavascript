// AI assisted development
import { Page, Locator } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

/**
 * ModalComponent - Reusable modal/dialog component
 */
export class ModalComponent extends BaseComponent {
  // Locators
  private readonly title = this.getLocator('[data-testid="modal-title"]');
  private readonly closeButton = this.getLocator('[data-testid="modal-close"]');
  private readonly confirmButton = this.getLocator('[data-testid="modal-confirm"]');
  private readonly cancelButton = this.getLocator('[data-testid="modal-cancel"]');
  private readonly content = this.getLocator('[data-testid="modal-content"]');

  constructor(page: Page, rootSelector = '[data-testid="modal"]') {
    super(page, rootSelector);
  }

  /**
   * Get modal title text
   */
  async getTitle(): Promise<string | null> {
    return await this.title.textContent();
  }

  /**
   * Get modal content text
   */
  async getContent(): Promise<string | null> {
    return await this.content.textContent();
  }

  /**
   * Close modal via X button
   */
  async close(): Promise<void> {
    await this.closeButton.click();
    await this.waitForHidden();
  }

  /**
   * Confirm modal action
   */
  async confirm(): Promise<void> {
    await this.confirmButton.click();
  }

  /**
   * Cancel modal action
   */
  async cancel(): Promise<void> {
    await this.cancelButton.click();
    await this.waitForHidden();
  }

  /**
   * Close modal by clicking outside
   */
  async clickOutside(): Promise<void> {
    await this.page.click('body', { position: { x: 0, y: 0 } });
  }

  /**
   * Close modal with Escape key
   */
  async pressEscape(): Promise<void> {
    await this.page.keyboard.press('Escape');
  }
}
