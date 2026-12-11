const { defineConfig } = require("@playwright/test");
module.exports = defineConfig({
  testDir: __dirname,
  testMatch: "probe.spec.cjs",
  outputDir: `${__dirname}/.probe-results`,
  preserveOutput: "never",
  reporter: "list",
  use: { browserName: "chromium", viewport: { width: 1152, height: 900 }, deviceScaleFactor: 1 }
});
