// AI assisted development
import { test as base, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { ApiHelper } from '../utils/ApiHelper';
import { WaitHelper } from '../utils/WaitHelper';
import { Logger } from '../utils/Logger';

/**
 * Extended test fixtures with page objects and helpers
 * Use: import { test, expect } from '@fixtures/test-fixtures';
 */

// Define custom fixture types
type CustomFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  apiHelper: ApiHelper;
  waitHelper: WaitHelper;
};

// Extend base test with custom fixtures
export const test = base.extend<CustomFixtures>({
  // Login Page fixture
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  // Dashboard Page fixture
  dashboardPage: async ({ page }, use) => {
    const dashboardPage = new DashboardPage(page);
    await use(dashboardPage);
  },

  // API Helper fixture
  apiHelper: async ({ request }, use) => {
    const apiHelper = new ApiHelper(request);
    await use(apiHelper);
  },

  // Wait Helper fixture
  waitHelper: async ({ page }, use) => {
    const waitHelper = new WaitHelper(page);
    await use(waitHelper);
  },
});

// Re-export expect for convenience
export { expect } from '@playwright/test';

/**
 * Test hooks for common setup/teardown
 */
export const hooks = {
  /**
   * Before each test - log test start
   */
  beforeEach: (testInfo: { title: string }) => {
    Logger.info(`Starting test: ${testInfo.title}`);
  },

  /**
   * After each test - log test result
   */
  afterEach: (testInfo: { title: string; status?: string }) => {
    Logger.info(`Finished test: ${testInfo.title} - ${testInfo.status}`);
  },
};
