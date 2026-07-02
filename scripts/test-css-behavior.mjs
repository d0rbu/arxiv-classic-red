import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { JSDOM } from "jsdom";

const ARXIV_HOME = "https://arxiv.org/";
const CLASSIC_RED = "rgb(174, 42, 36)";

async function fetchText(url) {
  const response = await fetch(url);
  assert.ok(response.ok, `failed to fetch ${url}: ${response.status}`);
  return response.text();
}

function appendStyle(document, css) {
  const style = document.createElement("style");
  style.textContent = css;
  document.head.append(style);
}

const html = await fetchText(ARXIV_HOME);
const dom = new JSDOM(html, { pretendToBeVisual: true, url: ARXIV_HOME });
const { document } = dom.window;
const header = document.querySelector(".ds-site-header");

assert.ok(header, "live arXiv page must include .ds-site-header");

const headerStylesheet = document.querySelector('link[href*="arxiv-header-footer.css"]');
assert.ok(headerStylesheet, "live arXiv page must include arxiv-header-footer.css");

const headerCssUrl = new URL(headerStylesheet.getAttribute("href"), ARXIV_HOME);
const headerCss = await fetchText(headerCssUrl);

assert.match(headerCss, /--arxiv-ink:\s*#1c1a17/i, "live arXiv CSS should define the new dark gray token");
assert.match(headerCss, /\.ds-site-header\s*{[^}]*background:\s*var\(--arxiv-ink\)/s, "live arXiv CSS should use the dark gray token for the header");

appendStyle(document, headerCss);
appendStyle(document, await readFile(new URL("../extension/classic-red.css", import.meta.url), "utf8"));

const background = dom.window.getComputedStyle(header).backgroundColor;
assert.equal(background, CLASSIC_RED);

console.log(`CSS behavior check passed: live .ds-site-header computes to ${background}.`);
