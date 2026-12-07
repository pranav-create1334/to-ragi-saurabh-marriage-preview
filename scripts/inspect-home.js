const { chromium } = require("playwright-core");
const path = require("path");
const executablePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const base = "http://localhost:3001";
const out = path.join(process.cwd(), "screenshots");

(async () => {
  const browser = await chromium.launch({ executablePath, headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 1000 } });
  await page.goto(base, { waitUntil: "networkidle" });
  await page.waitForTimeout(2000);
  console.log("URL:", page.url());
  console.log("BODY TEXT:", (await page.locator("body").innerText()).replace(/\s+/g, " ").slice(0, 800));
  console.log("scrollHeight:", await page.evaluate(() => document.documentElement.scrollHeight));
  for (const sel of ["header", "main", "footer", "section", "[class*='hint']", "[class*='footer']"]) {
    const loc = page.locator(sel).first();
    if (await loc.count()) {
      console.log(sel, await loc.boundingBox());
    }
  }
  await page.screenshot({ path: path.join(out, "12-envelope-full.png"), fullPage: true });
  await browser.close();
})();
