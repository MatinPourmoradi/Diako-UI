import tailwindcss from "@tailwindcss/vite";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";
import { kitSource } from "./kit-source.ts";

export default defineConfig({
  plugins: [tailwindcss()],
  resolve: kitSource,
  test: {
    include: ["test/**/*.test.tsx"],
    // Some Windows setups block the IPv6 localhost.
    api: { host: "127.0.0.1" },
    browser: {
      enabled: true,
      headless: true,
      screenshotFailures: false,
      viewport: { width: 1280, height: 800 },
      instances: [
        // The Chrome that is already on the machine, here and on GitHub's.
        { browser: "chromium", provider: playwright({ launchOptions: { channel: "chrome" } }) },
        // Safari's engine; `npx playwright install webkit` fetches it.
        { browser: "webkit", provider: playwright() },
      ],
    },
  },
});
