// AI assisted development
import { FullConfig } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';

/**
 * Global setup function that runs once before all tests
 * Use for: database seeding, API setup, test data preparation
 */
async function globalSetup(config: FullConfig): Promise<void> {
  // Load environment variables
  const env = process.env.ENV || 'dev';
  dotenv.config({ path: path.resolve(__dirname, `.env.${env}`) });

  console.log(`\n🚀 Global Setup Started`);
  console.log(`📍 Environment: ${env.toUpperCase()}`);
  console.log(`🌐 Base URL: ${process.env.BASE_URL}`);

  // Create necessary directories
  const directories = [
    'playwright/.auth',
    'test-results',
    'playwright-report',
    'allure-results',
  ];

  for (const dir of directories) {
    const fullPath = path.resolve(__dirname, '../../', dir);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
      console.log(`📁 Created directory: ${dir}`);
    }
  }

  // Initialize empty auth state if not exists
  const authFile = path.resolve(__dirname, '../../playwright/.auth/user.json');
  if (!fs.existsSync(authFile)) {
    fs.writeFileSync(authFile, JSON.stringify({ cookies: [], origins: [] }));
    console.log('🔐 Created empty auth state file');
  }

  // Add any global setup logic here:
  // - Seed test database
  // - Create test users via API
  // - Clear cache
  // - Setup test data

  console.log(`✅ Global Setup Completed\n`);
}

export default globalSetup;
