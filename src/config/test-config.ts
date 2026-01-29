// AI assisted development
import dotenv from 'dotenv';
import path from 'path';

// Load environment config
const env = process.env.ENV || 'dev';
dotenv.config({ path: path.resolve(__dirname, `.env.${env}`) });

/**
 * Centralized test configuration
 * Access environment variables with type safety and defaults
 */
export const TestConfig = {
  // Environment
  env: env,
  isCI: !!process.env.CI,

  // URLs
  baseUrl: process.env.BASE_URL || 'http://localhost:3000',
  apiBaseUrl: process.env.API_BASE_URL || 'http://localhost:3001',

  // Authentication
  auth: {
    username: process.env.AUTH_USERNAME || 'testuser@example.com',
    password: process.env.AUTH_PASSWORD || 'password123',
  },

  // Timeouts
  timeouts: {
    default: parseInt(process.env.DEFAULT_TIMEOUT || '30000', 10),
    navigation: parseInt(process.env.NAVIGATION_TIMEOUT || '60000', 10),
    action: 15000,
    expect: 10000,
  },

  // Feature flags
  features: {
    enableScreenshots: process.env.ENABLE_SCREENSHOTS === 'true',
    enableVideo: process.env.ENABLE_VIDEO === 'true',
    enableTrace: process.env.ENABLE_TRACE === 'true',
  },

  // Logging
  logLevel: process.env.LOG_LEVEL || 'info',

  // Paths
  paths: {
    screenshots: 'test-results/screenshots',
    videos: 'test-results/videos',
    traces: 'test-results/traces',
    authState: 'playwright/.auth/user.json',
  },
} as const;

export type TestConfigType = typeof TestConfig;
