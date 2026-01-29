// AI assisted development
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';
import { TestConfig } from '../config/test-config';
import { Logger } from '../utils/Logger';

/**
 * LoginPage - Page Object for login functionality
 * Example implementation demonstrating POM pattern
 */
export class LoginPage extends BasePage {
  // Page URL
  get url(): string {
    return `${this.baseUrl}/login`;
  }

  // Locators - Define all page elements
  private readonly usernameInput: Locator;
  private readonly passwordInput: Locator;
  private readonly loginButton: Locator;
  private readonly rememberMeCheckbox: Locator;
  private readonly forgotPasswordLink: Locator;
  private readonly signUpLink: Locator;
  private readonly errorMessage: Locator;
  private readonly loadingSpinner: Locator;

  constructor(page: Page) {
    super(page);

    // Initialize locators using various strategies
    this.usernameInput = page.locator('[data-testid="username-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.loginButton = page.locator('[data-testid="login-button"]');
    this.rememberMeCheckbox = page.locator('[data-testid="remember-me"]');
    this.forgotPasswordLink = page.getByRole('link', { name: 'Forgot Password' });
    this.signUpLink = page.getByRole('link', { name: 'Sign Up' });
    this.errorMessage = page.locator('[data-testid="error-message"]');
    this.loadingSpinner = page.locator('[data-testid="loading-spinner"]');
  }

  /**
   * Enter username
   */
  async enterUsername(username: string): Promise<void> {
    Logger.debug(`Entering username: ${username}`);
    await this.fill(this.usernameInput, username);
  }

  /**
   * Enter password
   */
  async enterPassword(password: string): Promise<void> {
    Logger.debug('Entering password');
    await this.fill(this.passwordInput, password);
  }

  /**
   * Click login button
   */
  async clickLogin(): Promise<void> {
    Logger.debug('Clicking login button');
    await this.click(this.loginButton);
  }

  /**
   * Check remember me checkbox
   */
  async checkRememberMe(): Promise<void> {
    await this.check(this.rememberMeCheckbox);
  }

  /**
   * Uncheck remember me checkbox
   */
  async uncheckRememberMe(): Promise<void> {
    await this.uncheck(this.rememberMeCheckbox);
  }

  /**
   * Click forgot password link
   */
  async clickForgotPassword(): Promise<void> {
    await this.click(this.forgotPasswordLink);
  }

  /**
   * Click sign up link
   */
  async clickSignUp(): Promise<void> {
    await this.click(this.signUpLink);
  }

  /**
   * Get error message text
   */
  async getErrorMessage(): Promise<string | null> {
    await this.waitForVisible(this.errorMessage);
    return await this.getText(this.errorMessage);
  }

  /**
   * Check if error message is visible
   */
  async isErrorVisible(): Promise<boolean> {
    return await this.isVisible(this.errorMessage);
  }

  /**
   * Wait for loading to complete
   */
  async waitForLoadingComplete(): Promise<void> {
    await this.waitForHidden(this.loadingSpinner);
  }

  /**
   * Perform complete login with credentials
   */
  async login(username: string, password: string): Promise<void> {
    Logger.info(`Logging in as: ${username}`);
    await this.enterUsername(username);
    await this.enterPassword(password);
    await this.clickLogin();
    await this.waitForLoadingComplete();
  }

  /**
   * Perform login with default test credentials
   */
  async loginWithDefaultCredentials(): Promise<void> {
    await this.login(TestConfig.auth.username, TestConfig.auth.password);
  }

  /**
   * Assert login page is displayed
   */
  async assertLoginPageDisplayed(): Promise<void> {
    await this.assertVisible(this.usernameInput);
    await this.assertVisible(this.passwordInput);
    await this.assertVisible(this.loginButton);
  }

  /**
   * Assert invalid credentials error
   */
  async assertInvalidCredentialsError(): Promise<void> {
    await this.assertVisible(this.errorMessage);
    await this.assertText(this.errorMessage, 'Invalid');
  }
}
