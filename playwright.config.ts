import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: 'e2e',
  // The pricing section picks its currency from the visitor's time zone and language (London or en-GB shows £).
  // Pin a US default so tests that expect $ pass on any machine; tests for other currencies set their own context.
  use: { timezoneId: 'America/New_York', locale: 'en-US' },
});
