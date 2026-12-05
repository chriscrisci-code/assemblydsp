import { getPath, mergeContent } from "../lib/site-content.js";
import { isAdminEnabled } from "./admin-enabled.js";
import { applyDownloadLinks, applyFooterBuild, loadCurrentBuild } from "./build-info.js";

const LETTER_CLASSES = ["c-teal", "c-eq", "c-comp", "c-rs", "c-teal"];

export function applySiteContent(content) {
  const data = mergeContent(content);

  if (data.meta?.title) {
    document.title = data.meta.title;
    document
      .querySelectorAll('meta[property="og:title"], meta[name="twitter:title"]')
      .forEach((el) => el.setAttribute("content", data.meta.title));
  }
  if (data.meta?.description) {
    document
      .querySelectorAll(
        'meta[name="description"], meta[property="og:description"], meta[name="twitter:description"]',
      )
      .forEach((el) => el.setAttribute("content", data.meta.description));
  }

  document.querySelectorAll("[data-content]").forEach((el) => {
    const value = getPath(data, el.dataset.content);
    if (value == null) return;
    const text = String(value);
    if (el.hasAttribute("data-linkify")) fillWithLinks(el, text);
    else el.textContent = text;
    el.hidden = text.trim() === "";
  });

  document.querySelectorAll("[data-content-alt]").forEach((el) => {
    const value = getPath(data, el.dataset.contentAlt);
    if (value == null) return;
    el.setAttribute("alt", String(value));
  });

  applyBackground(data.theme?.background);
  renderProductName(data.hero?.productName || "CHUNK");
  renderVstLine(data.footer?.vst || "");

  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  loadCurrentBuild().then((build) => {
    applyDownloadLinks(build);
    applyFooterBuild(document.getElementById("chunk-build"), build);
  });
}

export function applyBackground(color) {
  if (typeof color !== "string" || !/^#[0-9a-fA-F]{6}$/.test(color)) return;
  const root = document.documentElement;
  root.style.setProperty("--bg", color);
  root.style.setProperty("--bg-deep", shadeHex(color, -15));
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", color);
}

function shadeHex(hex, amount) {
  const value = Number.parseInt(hex.slice(1), 16);
  const channel = (shift) =>
    Math.max(0, Math.min(255, ((value >> shift) & 255) + amount))
      .toString(16)
      .padStart(2, "0");
  return `#${channel(16)}${channel(8)}${channel(0)}`;
}

function fillWithLinks(el, text) {
  const pattern = /https?:\/\/[^\s]+/g;
  el.replaceChildren();
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const url = match[0];
    const index = match.index ?? 0;
    if (index > last) el.append(document.createTextNode(text.slice(last, index)));
    const link = document.createElement("a");
    link.href = url;
    link.textContent = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    el.append(link);
    last = index + url.length;
  }
  if (last < text.length) el.append(document.createTextNode(text.slice(last)));
}

function renderProductName(name) {
  const mark = document.querySelector(".chunk-mark");
  if (!mark) return;
  mark.setAttribute("aria-label", name);
  mark.replaceChildren();
  [...name].forEach((ch, i) => {
    const span = document.createElement("span");
    span.className = LETTER_CLASSES[i % LETTER_CLASSES.length];
    span.textContent = ch;
    mark.appendChild(span);
  });
}

function renderVstLine(text) {
  const host = document.querySelector("[data-vst-line]");
  if (!host) return;

  if (!isAdminEnabled()) {
    host.textContent = text;
    return;
  }

  const button = document.createElement("button");
  button.type = "button";
  button.className = "secret-t";
  button.setAttribute("aria-label", "Admin");
  button.textContent = "T";

  const match = text.match(/VST/i);
  if (!match) {
    host.replaceChildren(document.createTextNode(text), button);
    return;
  }

  const i = match.index;
  host.replaceChildren(
    document.createTextNode(text.slice(0, i + 2)),
    button,
    document.createTextNode(text.slice(i + 3)),
  );
}

export async function loadSiteContent() {
  try {
    const response = await fetch(`/content.json?t=${Date.now()}`, { cache: "no-store" });
    if (!response.ok) return mergeContent({});
    return mergeContent(await response.json());
  } catch {
    return mergeContent({});
  }
}
