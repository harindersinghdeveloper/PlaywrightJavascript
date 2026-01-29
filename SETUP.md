# Playwright UI Test Automation Framework - Setup Guide

This document provides comprehensive instructions for setting up the Playwright UI testing framework from scratch on any machine.

---

## Table of Contents

1. [Prerequisites](#prerequisites)
2. [Project Setup](#project-setup)
3. [Project Structure](#project-structure)
4. [Configuration Files](#configuration-files)
5. [Dependencies](#dependencies)
6. [Running Tests](#running-tests)
7. [Writing Tests](#writing-tests)
8. [CI/CD Integration](#cicd-integration)
9. [Troubleshooting](#troubleshooting)

---

## Prerequisites

### Required Software

| Software | Version | Download Link |
|----------|---------|---------------|
| Node.js | 20.x or higher | https://nodejs.org/ |
| npm | 10.x or higher | Comes with Node.js |
| Git | Latest | https://git-scm.com/ |
| VS Code (recommended) | Latest | https://code.visualstudio.com/ |

### Verify Installation

Open terminal/command prompt and run:

```bash
node --version    # Should show v20.x.x or higher
npm --version     # Should show 10.x.x or higher
git --version     # Should show git version 2.x.x
```

### VS Code Extensions (Recommended)

1. **Playwright Test for VSCode** - Official extension for running tests
2. **ESLint** - Code linting
3. **Prettier** - Code formatting
4. **TypeScript** - TypeScript support

---

## Project Setup

### Option A: Clone Existing Repository

```bash
# Clone the repository
git clone <repository-url>
cd playwright-ui-tests

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

### Option B: Create Project from Scratch

Follow these steps to create the project manually:

#### Step 1: Create Project Directory

```bash
mkdir playwright-ui-tests
cd playwright-ui-tests
```

#### Step 2: Initialize npm Project

```bash
npm init -y
```

#### Step 3: Install Dependencies

```bash
# Install Playwright
npm install -D @playwright/test

# Install TypeScript
npm install -D typescript @types/node

# Install utilities
npm install -D cross-env dotenv rimraf

# Install linting tools
npm install -D eslint @typescript-eslint/eslint-plugin @typescript-eslint/parser prettier

# Install reporting
npm install -D allure-playwright allure-commandline
```

#### Step 4: Install Playwright Browsers

```bash
npx playwright install
```

This installs Chromium, Firefox, and WebKit browsers.

#### Step 5: Create Directory Structure

```bash
# Create directories (Windows PowerShell)
mkdir src\config
mkdir src\pages\components
mkdir src\utils
mkdir src\fixtures
mkdir tests\login
mkdir tests\dashboard
mkdir tests\example
mkdir playwright\.auth

# Create directories (Linux/Mac)
mkdir -p src/config src/pages/components src/utils src/fixtures
mkdir -p tests/login tests/dashboard tests/example
mkdir -p playwright/.auth
```

---

## Project Structure

```
playwright-ui-tests/
├── src/
│   ├── config/
│   │   ├── .env.dev           # Development environment variables
│   │   ├── .env.staging       # Staging environment variables
│   │   ├── .env.prod          # Production environment variables
│   │   ├── global-setup.ts    # Global setup before all tests
│   │   ├── global-teardown.ts # Global teardown after all tests
│   │   └── test-config.ts     # Centralized configuration
│   │
│   ├── pages/
│   │   ├── components/
│   │   │   ├── BaseComponent.ts   # Base class for components
│   │   │   ├── HeaderComponent.ts # Header component
│   │   │   └── ModalComponent.ts  # Modal dialog component
│   │   ├── BasePage.ts        # Base class for all pages
│   │   ├── LoginPage.ts       # Login page object
│   │   ├── DashboardPage.ts   # Dashboard page object
│   │   └── index.ts           # Central exports
│   │
│   ├── utils/
│   │   ├── Logger.ts          # Logging utility
│   │   ├── TestDataGenerator.ts # Random test data generator
│   │   ├── ApiHelper.ts       # API request helper
│   │   └── WaitHelper.ts      # Wait/sync utilities
│   │
│   └── fixtures/
│       └── test-fixtures.ts   # Custom Playwright fixtures
│
├── tests/
│   ├── auth.setup.ts          # Authentication setup
│   ├── login/
│   │   └── login.spec.ts      # Login tests
│   ├── dashboard/
│   │   └── dashboard.spec.ts  # Dashboard tests
│   └── example/
│       ├── visual.spec.ts     # Visual regression tests
│       └── api-integration.spec.ts # API + UI tests
│
├── playwright/
│   └── .auth/                 # Auth state storage (gitignored)
│
├── playwright.config.ts       # Playwright configuration
├── tsconfig.json              # TypeScript configuration
├── package.json               # Dependencies and scripts
├── .eslintrc.json             # ESLint configuration
├── .prettierrc                # Prettier configuration
├── .gitignore                 # Git ignore rules
├── azure-pipelines.yml        # Azure DevOps pipeline
├── SETUP.md                   # This file
└── README.md                  # Project readme
```

---

## Configuration Files

### package.json

The `package.json` contains all dependencies and npm scripts:

```json
{
  "name": "playwright-ui-tests",
  "version": "1.0.0",
  "scripts": {
    "test": "npx playwright test",
    "test:headed": "npx playwright test --headed",
    "test:ui": "npx playwright test --ui",
    "test:debug": "npx playwright test --debug",
    "test:chrome": "npx playwright test --project=chromium",
    "test:firefox": "npx playwright test --project=firefox",
    "test:safari": "npx playwright test --project=webkit",
    "test:smoke": "npx playwright test --grep @smoke",
    "test:regression": "npx playwright test --grep @regression",
    "test:env:dev": "cross-env ENV=dev npx playwright test",
    "test:env:staging": "cross-env ENV=staging npx playwright test",
    "test:env:prod": "cross-env ENV=prod npx playwright test",
    "report": "npx playwright show-report",
    "codegen": "npx playwright codegen",
    "lint": "eslint . --ext .ts",
    "format": "prettier --write ."
  }
}
```

### playwright.config.ts

Key configuration settings:

| Setting | Value | Description |
|---------|-------|-------------|
| `testDir` | `./tests` | Test files location |
| `fullyParallel` | `true` | Run tests in parallel |
| `retries` | `2` (CI) / `0` (local) | Retry failed tests |
| `timeout` | `60000` | Test timeout (60s) |
| `baseURL` | from `.env` | Application URL |

### Environment Files (.env.dev, .env.staging, .env.prod)

```properties
# Base URL for the application
BASE_URL=https://dev.example.com

# API Base URL
API_BASE_URL=https://dev-api.example.com

# Authentication credentials
AUTH_USERNAME=testuser@example.com
AUTH_PASSWORD=Password123!

# Timeouts
DEFAULT_TIMEOUT=30000
NAVIGATION_TIMEOUT=60000
```

**Important:** Update these values with your actual application URLs and credentials.

---

## Dependencies

### Production Dependencies

None - this is a test-only project.

### Development Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `@playwright/test` | ^1.40.0 | Playwright test framework |
| `typescript` | ^5.3.0 | TypeScript compiler |
| `@types/node` | ^20.10.0 | Node.js type definitions |
| `cross-env` | ^7.0.3 | Cross-platform env variables |
| `dotenv` | ^16.3.1 | Load .env files |
| `eslint` | ^8.55.0 | Code linting |
| `@typescript-eslint/eslint-plugin` | ^6.13.0 | TypeScript ESLint |
| `@typescript-eslint/parser` | ^6.13.0 | TypeScript ESLint parser |
| `prettier` | ^3.1.0 | Code formatting |
| `rimraf` | ^5.0.5 | Cross-platform rm -rf |
| `allure-playwright` | ^2.10.0 | Allure reporter |
| `allure-commandline` | ^2.25.0 | Allure CLI |

### Install All Dependencies

```bash
npm install -D @playwright/test typescript @types/node cross-env dotenv eslint @typescript-eslint/eslint-plugin @typescript-eslint/parser prettier rimraf allure-playwright allure-commandline
```

---

## Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Run tests with browser visible
npm run test:headed

# Open Playwright UI mode (interactive)
npm run test:ui

# Debug mode
npm run test:debug
```

### Browser-Specific Tests

```bash
# Chrome only
npm run test:chrome

# Firefox only
npm run test:firefox

# Safari (WebKit) only
npm run test:safari
```

### Test Tags/Filters

```bash
# Run smoke tests
npm run test:smoke

# Run regression tests
npm run test:regression

# Run specific test file
npx playwright test tests/login/login.spec.ts

# Run tests matching pattern
npx playwright test -g "user can login"
```

### Environment-Specific Tests

```bash
# Development environment
npm run test:env:dev

# Staging environment
npm run test:env:staging

# Production environment
npm run test:env:prod
```

### View Reports

```bash
# Open HTML report
npm run report

# View trace files
npm run trace
```

### Record Tests (Code Generator)

```bash
# Open codegen to record tests
npm run codegen

# Record for specific URL
npx playwright codegen https://your-app.com
```

---

## Writing Tests

### Test Structure

```typescript
import { test, expect } from '../../src/fixtures/test-fixtures';

test.describe('Feature Name', () => {
  test.beforeEach(async ({ page }) => {
    // Setup before each test
  });

  test('@smoke Test name', async ({ page, loginPage }) => {
    // Test implementation
  });

  test.afterEach(async ({ page }) => {
    // Cleanup after each test
  });
});
```

### Using Page Objects

```typescript
// Login and verify dashboard
test('User login flow', async ({ loginPage, dashboardPage }) => {
  await loginPage.goto();
  await loginPage.login('user@test.com', 'password');
  await dashboardPage.assertDashboardDisplayed();
});
```

### Test Tags

Use tags to categorize tests:

- `@smoke` - Critical path tests
- `@regression` - Full regression tests
- `@visual` - Visual regression tests
- `@integration` - API + UI integration tests

---

## CI/CD Integration

### Azure DevOps

The `azure-pipelines.yml` file is included. To use:

1. Push the code to Azure Repos
2. Create a new pipeline pointing to `azure-pipelines.yml`
3. Configure pipeline variables:
   - `ENV`: Target environment (dev/staging/prod)
   - Add any secrets as pipeline secrets

### GitHub Actions

Create `.github/workflows/playwright.yml`:

```yaml
name: Playwright Tests
on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: 20
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npx playwright test
        env:
          ENV: staging
      - uses: actions/upload-artifact@v4
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

---

## Troubleshooting

### Common Issues

#### 1. Browsers Not Installed

```bash
# Error: Browser not found
npx playwright install
```

#### 2. Permission Denied on Linux

```bash
# Install browser dependencies
npx playwright install-deps
```

#### 3. Tests Timeout

Increase timeout in `playwright.config.ts`:

```typescript
timeout: 120000, // 2 minutes
```

#### 4. Authentication Issues

Ensure `playwright/.auth/` directory exists and `.env` credentials are correct.

#### 5. TypeScript Errors

```bash
# Check TypeScript compilation
npx tsc --noEmit
```

### Debug Tips

1. **Run with trace**: `npx playwright test --trace on`
2. **Slow motion**: Add `slowMo: 1000` in config
3. **Keep browser open**: Add `headless: false` in config
4. **Pause execution**: Add `await page.pause()` in test

### Getting Help

- Playwright Docs: https://playwright.dev/docs/intro
- GitHub Issues: https://github.com/microsoft/playwright/issues
- Stack Overflow: Tag `playwright`

---

## Quick Start Checklist

- [ ] Node.js 20+ installed
- [ ] Clone/create project
- [ ] Run `npm install`
- [ ] Run `npx playwright install`
- [ ] Update `.env.*` files with your URLs
- [ ] Run `npm test` to verify setup
- [ ] Open `npm run test:ui` for visual test runner

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0.0 | 2026-01-23 | Initial framework setup |

---

*Document created with AI assistance*
