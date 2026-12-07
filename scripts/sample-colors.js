const { chromium } = require("playwright-core");

const executablePath = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const base = "http://localhost:3001";

(async () => {
  const browser = await chromium.launch({ executablePath, headless: true });
  const page = await browser.newPage();
  await page.goto(`${base}/images/wedding-enveloped.webp`, { waitUntil: "networkidle" });

  const samples = await page.evaluate(async () => {
    const img = document.querySelector("img");
    await img.decode();
    const canvas = document.createElement("canvas");
    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0);
    const points = {
      topLeft: [4, 4],
      topCenter: [img.naturalWidth / 2, 4],
      topRight: [img.naturalWidth - 4, 4],
      midLeft: [4, img.naturalHeight / 2],
      midRight: [img.naturalWidth - 4, img.naturalHeight / 2],
      bottomLeft: [4, img.naturalHeight - 4],
      bottomCenter: [img.naturalWidth / 2, img.naturalHeight - 4],
      bottomRight: [img.naturalWidth - 4, img.naturalHeight - 4],
      underNames: [img.naturalWidth / 2, img.naturalHeight * 0.33],
      aboveDate: [img.naturalWidth / 2, img.naturalHeight * 0.24],
      belowTap: [img.naturalWidth / 2, img.naturalHeight * 0.78],
      topQuarter: [img.naturalWidth / 2, img.naturalHeight * 0.1],
      bottomQuarter: [img.naturalWidth / 2, img.naturalHeight * 0.9],
    };
    const out = { width: img.naturalWidth, height: img.naturalHeight };
    for (const [key, [x, y]] of Object.entries(points)) {
      const [r, g, b] = ctx.getImageData(Math.round(x), Math.round(y), 1, 1).data;
      out[key] = `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
    }
    return out;
  });

  console.log(JSON.stringify(samples, null, 2));
  await browser.close();
})();
