const { chromium } = require("playwright-core");
const path = require("path");

const executablePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const base = "http://localhost:3001";

(async () => {
  const browser = await chromium.launch({ executablePath, headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(1600);
  await page.screenshot({ path: path.join("screenshots", "13-envelope-fixed.png") });

  await page.goto(`${base}/invitation`, { waitUntil: "networkidle" });
  await page.waitForTimeout(1800);
  await page.screenshot({ path: path.join("screenshots", "14-hero-fixed.png") });

  await browser.close();
  console.log("done");
})();
