const { defineConfig } = require("@playwright/test");

module.exports = defineConfig({
  testDir: ".",
  fullyParallel: true,
  // One worker per vCPU, so a bigger runner gets to use all of its cores.
  workers: "100%",
  retries: 0,
  reporter: "list",
  use: { browserName: "chromium", viewport: { width: 1280, height: 800 } },
});
