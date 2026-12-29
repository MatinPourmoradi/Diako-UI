import tailwindcss from "@tailwindcss/vite";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";
import { kitSource } from "./kit-source.ts";

/** A click on something that never appears fails soon, not after 15 seconds. */
const actionTimeout = 5000;

export default defineConfig({
  plugins: [tailwindcss()],
  resolve: kitSource,
  test: {
    include: ["test/**/*.test.tsx"],
    // More pages at once starve each other: WebKit then draws no frames for seconds, and clicks wait for one.
    maxWorkers: 4,
    // As long as `waitFor` in test/overlays.tsx, and for the same reason.
    expect: { poll: { timeout: 5000 } },
    // Some Windows setups block the IPv6 localhost.
    api: { host: "127.0.0.1" },
    browser: {
      enabled: true,
      headless: true,
      screenshotFailures: false,
      viewport: { width: 1280, height: 800 },
      instances: [
        // The Chrome that is already on the machine, here and on GitHub's.
        {
          browser: "chromium",
          provider: playwright({ launchOptions: { channel: "chrome" }, actionTimeout }),
        },
        // Safari's engine; `npx playwright install webkit` fetches it.
        { browser: "webkit", provider: playwright({ actionTimeout }) },
      ],
    },
  },
});
