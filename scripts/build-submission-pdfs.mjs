#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { chromium } from "@playwright/test";

const ROOT = process.cwd();
const OUT_DIR = path.join(ROOT, "submission-out");
const LIVE_URL = "https://finpilot-five-theta.vercel.app";

function readEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return {};
  const out = {};
  for (const rawLine of fs.readFileSync(filePath, "utf8").split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const eq = line.indexOf("=");
    if (eq <= 0) continue;
    out[line.slice(0, eq).trim()] = line.slice(eq + 1).trim();
  }
  return out;
}

function toDataUri(relPath) {
  const abs = path.join(ROOT, relPath);
  const buf = fs.readFileSync(abs);
  return `data:image/png;base64,${buf.toString("base64")}`;
}

async function main() {
  fs.mkdirSync(OUT_DIR, { recursive: true });

  const demoEnv = readEnvFile(path.join(ROOT, ".tmp/demo-accounts.env"));
  const demoEmail = demoEnv.SEED_USER_3_EMAIL || "finpilot.canchuy@example.com";
  const demoPassword = demoEnv.SEED_USER_3_PASSWORD || "(set in .tmp/demo-accounts.env)";

  const a4HtmlPath = path.join(ROOT, "docs/submission/templates/usage-guide-A4.html");
  let a4Html = fs.readFileSync(a4HtmlPath, "utf8");
  a4Html = a4Html
    .replaceAll("{{LIVE_URL}}", LIVE_URL)
    .replaceAll("{{DEMO_EMAIL}}", demoEmail)
    .replaceAll("{{DEMO_PASSWORD}}", demoPassword);

  const slidesHtmlPath = path.join(ROOT, "docs/submission/templates/slides.html");
  let slidesHtml = fs.readFileSync(slidesHtmlPath, "utf8");
  slidesHtml = slidesHtml
    .replaceAll("{{LIVE_URL}}", LIVE_URL)
    .replaceAll("{{SHOT_DASHBOARD_MOBILE}}", toDataUri("docs/evidence/screenshots/mobile-375-10-dashboard.png"))
    .replaceAll("{{SHOT_DASHBOARD_DESKTOP}}", toDataUri("docs/evidence/screenshots/desktop-1280-10-dashboard.png"))
    .replaceAll("{{SHOT_SIMULATOR}}", toDataUri("docs/evidence/screenshots/desktop-1280-30-simulator-result.png"))
    .replaceAll("{{SHOT_ASSISTANT}}", toDataUri("docs/evidence/screenshots/desktop-1280-61-live-proposal-approved.png"))
    .replaceAll("{{SHOT_RECEIPT}}", toDataUri("docs/evidence/screenshots/desktop-1280-62-live-receipt-draft.png"));

  const browser = await chromium.launch();
  try {
    const page1 = await browser.newPage();
    await page1.setContent(a4Html, { waitUntil: "load" });
    const a4PdfPath = path.join(OUT_DIR, "FinPilot-AI-Huong-Dan-Su-Dung-A4.pdf");
    await page1.pdf({
      path: a4PdfPath,
      format: "A4",
      printBackground: true,
      preferCSSPageSize: true,
    });
    await page1.close();

    const page2 = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    await page2.setContent(slidesHtml, { waitUntil: "load" });
    const slidesPdfPath = path.join(OUT_DIR, "FinPilot-AI-Slides-10p.pdf");
    await page2.pdf({
      path: slidesPdfPath,
      width: "1280px",
      height: "720px",
      printBackground: true,
      preferCSSPageSize: true,
    });
    await page2.close();

    console.log("Generated:", a4PdfPath);
    console.log("Generated:", slidesPdfPath);
  } finally {
    await browser.close();
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
