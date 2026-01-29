// AI assisted development
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { HeaderComponent } from './components/HeaderComponent';
import { Logger } from '../utils/Logger';

/**
 * DashboardPage - Page Object for main dashboard
 * Example demonstrating page with components
 */
export class DashboardPage extends BasePage {
  // Page URL
  get url(): string {
    return `${this.baseUrl}/dashboard`;
  }

  // Components
  readonly header: HeaderComponent;

  // Locators
  private readonly welcomeMessage: Locator;
  private readonly statsCards: Locator;
  private readonly recentActivityList: Locator;
  private readonly quickActionsSection: Locator;
  private readonly notificationBanner: Locator;
  private readonly userAvatar: Locator;
  private readonly logoutButton: Locator;

  constructor(page: Page) {
    super(page);

    // Initialize components
    this.header = new HeaderComponent(page);

    // Initialize locators
    this.welcomeMessage = page.locator('[data-testid="welcome-message"]');
    this.statsCards = page.locator('[data-testid="stats-card"]');
    this.recentActivityList = page.locator('[data-testid="recent-activity"]');
    this.quickActionsSection = page.locator('[data-testid="quick-actions"]');
    this.notificationBanner = page.locator('[data-testid="notification-banner"]');
    this.userAvatar = page.locator('[data-testid="user-avatar"]');
    this.logoutButton = page.locator('[data-testid="logout-button"]');
  }

  /**
   * Get welcome message text
   */
  async getWelcomeMessage(): Promise<string | null> {
    return await this.getText(this.welcomeMessage);
  }

  /**
   * Get stats cards count
   */
  async getStatsCardsCount(): Promise<number> {
    return await this.getCount(this.statsCards);
  }

  /**
   * Get stat card value by index
   */
  async getStatValue(index: number): Promise<string | null> {
    const card = this.statsCards.nth(index);
    return await card.locator('[data-testid="stat-value"]').textContent();
  }

  /**
   * Get recent activity items count
   */
  async getRecentActivityCount(): Promise<number> {
    return await this.recentActivityList.locator('li').count();
  }

  /**
   * Click quick action by name
   */
  async clickQuickAction(actionName: string): Promise<void> {
    Logger.debug(`Clicking quick action: ${actionName}`);
    await this.quickActionsSection.getByRole('button', { name: actionName }).click();
  }

  /**
   * Check if notification banner is visible
   */
  async isNotificationBannerVisible(): Promise<boolean> {
    return await this.isVisible(this.notificationBanner);
  }

  /**
   * Dismiss notification banner
   */
  async dismissNotificationBanner(): Promise<void> {
    const closeButton = this.notificationBanner.locator('[data-testid="close-button"]');
    await this.click(closeButton);
  }

  /**
   * Click user avatar to open menu
   */
  async clickUserAvatar(): Promise<void> {
    await this.click(this.userAvatar);
  }

  /**
   * Logout from dashboard
   */
  async logout(): Promise<void> {
    Logger.info('Logging out');
    await this.clickUserAvatar();
    await this.click(this.logoutButton);
  }

  /**
   * Assert dashboard is displayed
   */
  async assertDashboardDisplayed(): Promise<void> {
    await this.assertVisible(this.welcomeMessage);
    await this.assertUrlContains('/dashboard');
  }

  /**
   * Assert user is logged in
   */
  async assertUserLoggedIn(username: string): Promise<void> {
    await this.assertText(this.welcomeMessage, username);
  }

  /**
   * Navigate to section via header
   */
  async navigateToSection(sectionName: string): Promise<void> {
    await this.header.navigateTo(sectionName);
  }

  /**
   * Search from header
   */
  async search(query: string): Promise<void> {
    await this.header.search(query);
  }
}
