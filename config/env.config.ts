import * as dotenv from 'dotenv';
import * as path from 'path';

/**
 * Loads the environment file chain in the following order:
 * 1. Root .env (default values)
 * 2. .env.{NODE_ENV|ENV} (environment-specific overrides)
 *
 * Set NODE_ENV (or ENV) before running tests, e.g.:
 *   cross-env NODE_ENV=qa npx playwright test
 */
const environment = process.env.NODE_ENV || process.env.ENV || 'dev';
const rootDir = path.resolve(__dirname, '..');

dotenv.config({ path: path.resolve(rootDir, '.env') });
dotenv.config({ path: path.resolve(rootDir, `.env.${environment}`), override: true });

export interface EnvConfiguration {
  NODE_ENV: string;
  BASE_URL: string;
  API_BASE_URL: string;
  USERNAME: string;
  PASSWORD: string;
  INVALID_USERNAME: string;
}

function requireEnv(key: string, fallback?: string): string {
  const value = process.env[key];
  if (value === undefined || value === '') {
    if (fallback !== undefined) return fallback;
    throw new Error(`Missing required environment variable: ${key}`);
  }
  return value;
}

export const envConfig: EnvConfiguration = {
  NODE_ENV: environment,
  BASE_URL: requireEnv('BASE_URL', 'https://www.saucedemo.com'),
  API_BASE_URL: requireEnv('API_BASE_URL', 'https://reqres.in/api'),
  USERNAME: requireEnv('USERNAME', 'standard_user'),
  PASSWORD: requireEnv('PASSWORD', 'secret_sauce'),
  INVALID_USERNAME: requireEnv('INVALID_USERNAME', 'invalid_user'),
};
