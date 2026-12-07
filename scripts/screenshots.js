const { chromium } = require("playwright-core");
const path = require("path");

const executablePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const base = "http://localhost:3001";
const out = path.join(process.cwd(), "screenshots");

(async () => {
  const browser = await chromium.launch({ executablePath, headless: true });
  const context = await browser.newContext({ viewport: { width: 1440, height: 1000 }, deviceScaleFactor: 1 });
  const page = await context.newPage();
  page.on("console", (msg) => {
    if (msg.type() === "error") console.log("CONSOLE ERROR:", msg.text());
  });
  page.on("pageerror", (err) => console.log("PAGE ERROR:", err.message));

  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(1800);
  await page.screenshot({ path: path.join(out, "01-envelope-desktop.png"), fullPage: false });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.reload({ waitUntil: "networkidle" });
  await page.waitForTimeout(1400);
  await page.screenshot({ path: path.join(out, "02-envelope-mobile.png"), fullPage: false });

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(`${base}/invitation`, { waitUntil: "networkidle" });
  await page.waitForTimeout(2200);
  await page.screenshot({ path: path.join(out, "03-hero-desktop.png"), fullPage: false });

  await page.evaluate(() => document.querySelector("#celebrations")?.scrollIntoView());
  await page.waitForTimeout(1600);
  await page.screenshot({ path: path.join(out, "04-celebrations-desktop.png"), fullPage: false });

  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(1800);
  await page.screenshot({ path: path.join(out, "05-paywall-desktop.png"), fullPage: false });

  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${base}/invitation`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1800);
  await page.screenshot({ path: path.join(out, "06-hero-mobile.png"), fullPage: false });
  await page.evaluate(() => document.querySelector("#celebrations")?.scrollIntoView());
  await page.waitForTimeout(1200);
  await page.screenshot({ path: path.join(out, "07-celebrations-mobile.png"), fullPage: false });
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(1600);
  await page.screenshot({ path: path.join(out, "08-paywall-mobile.png"), fullPage: false });

  await page.setViewportSize({ width: 1440, height: 1000 });
  await page.goto(`${base}/invitation`, { waitUntil: "networkidle" });
  await page.evaluate(() => window.scrollTo(0, document.documentElement.scrollHeight));
  await page.waitForTimeout(1200);
  await page.getByRole("button", { name: /unlock the full invitation/i }).click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(out, "09-payment-modal.png"), fullPage: false });

  await page.getByLabel("YOUR NAME ON THE GUEST LIST").fill("Aarav Mehta");
  await page.getByRole("button", { name: /pay .* securely/i }).click();
  await page.waitForTimeout(2600);
  await page.screenshot({ path: path.join(out, "10-payment-success.png"), fullPage: false });
  await page.getByRole("button", { name: /enter the celebration/i }).click();
  await page.waitForTimeout(900);
  await page.screenshot({ path: path.join(out, "11-unlocked.png"), fullPage: false });

  await browser.close();
  console.log("done");
})();
