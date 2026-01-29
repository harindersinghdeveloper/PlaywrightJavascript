// AI assisted development
import { Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

/**
 * HeaderComponent - Example reusable header component
 * Demonstrates component pattern for shared UI elements
 */
export class HeaderComponent extends BaseComponent {
  // Locators
  private readonly logo = this.getLocator('[data-testid="logo"]');
  private readonly navigationMenu = this.getLocator('nav');
  private readonly userMenu = this.getLocator('[data-testid="user-menu"]');
  private readonly searchInput = this.getLocator('[data-testid="search-input"]');
  private readonly notificationBell = this.getLocator('[data-testid="notifications"]');

  constructor(page: Page) {
    super(page, 'header');
  }

  /**
   * Click on logo to go home
   */
  async clickLogo(): Promise<void> {
    await this.logo.click();
  }

  /**
   * Navigate to menu item
   */
  async navigateTo(menuItem: string): Promise<void> {
    await this.navigationMenu.getByText(menuItem).click();
  }

  /**
   * Open user menu
   */
  async openUserMenu(): Promise<void> {
    await this.userMenu.click();
  }

  /**
   * Search for text
   */
  async search(query: string): Promise<void> {
    await this.searchInput.fill(query);
    await this.searchInput.press('Enter');
  }

  /**
   * Get notification count
   */
  async getNotificationCount(): Promise<string | null> {
    return await this.notificationBell.getAttribute('data-count');
  }

  /**
   * Click notifications
   */
  async clickNotifications(): Promise<void> {
    await this.notificationBell.click();
  }
}
