import { defineConfig, devices } from '@playwright/test';

const PORT = Number(process.env.E2E_PORT ?? 3217);

export default defineConfig({
    testDir: './tests/e2e',
    fullyParallel: true,
    forbidOnly: Boolean(process.env.CI),
    retries: process.env.CI ? 1 : 0,
    reporter: process.env.CI ? 'github' : 'list',
    use: {
        baseURL: `http://localhost:${PORT}`,
        trace: 'retain-on-failure',
    },
    projects: [
        { name: 'iphone', use: { ...devices['iPhone 14'] } },
        { name: 'pixel', use: { ...devices['Pixel 7'] } },
        { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    ],
    webServer: {
        // Tests run against the production build, so `pnpm build` has to run first (pnpm test:e2e does it).
        command: `pnpm start --port ${PORT}`,
        url: `http://localhost:${PORT}`,
        reuseExistingServer: false,
        timeout: 60_000,
        env: {
            // Keep third parties out of test runs: no Stripe, Telegram or SMS keys, so the APIs are mocked per test.
            STRIPE_SECRET_KEY: '',
            TELEGRAM_BOT_TOKEN: '',
            TWILIO_ACCOUNT_SID: '',
        },
    },
});
