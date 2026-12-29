const path = require("node:path");
const { pathToFileURL } = require("node:url");
const { test, expect } = require("@playwright/test");

const pageUrl = pathToFileURL(path.join(__dirname, "page.html")).href;

for (let run = 1; run <= 20; run++) {
  test(`tasks, sort and screenshot ${run}`, async ({ page }) => {
    await page.goto(pageUrl);

    const input = page.getByLabel("New task");
    for (let i = 0; i < 15; i++) {
      await input.fill(`task ${i}`);
      await input.press("Enter");
    }
    const items = page.locator("#list li");
    await expect(items).toHaveCount(15);
    await items.nth(3).click();
    await expect(page.locator("li.done")).toHaveCount(1);

    await page.getByRole("button", { name: "Sort rows" }).click();
    await expect(page.locator("#rows td").first()).toHaveText("0");
    await expect(page.locator("#rows td").last()).toHaveText("2999");

    expect((await page.screenshot()).length).toBeGreaterThan(1000);
  });
}
