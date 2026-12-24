import type { BrowserInfo, BrowserName, DeviceType, OSName } from "./Platform-types";

// The first match wins
const osPatterns: [OSName, RegExp][] = [
  ["android", /Android/],
  ["windows", /Windows/],
  ["macos", /Macintosh/],
  ["chromeos", /CrOS/],
  ["linux", /Linux/],
];

// The first match wins
const browserPatterns: [BrowserName, RegExp][] = [
  ["edge", /(?:Edg|EdgA|EdgiOS)\/(\d+)/],
  ["opera", /(?:OPR|OPT)\/(\d+)/],
  ["samsung-internet", /SamsungBrowser\/(\d+)/],
  ["firefox", /(?:Firefox|FxiOS)\/(\d+)/],
  ["chrome", /(?:Chrome|CriOS)\/(\d+)/],
  ["safari", /Version\/(\d+).* Safari\//],
];

// The shorter side of the screen, in CSS pixels
const minTabletScreenSize = 600;

/*
 * Returns the operating system.
 */
const os = (): OSName => {
  // Only supported on iOS
  if (CSS.supports("-webkit-touch-callout", "none")) {
    return "ios";
  }

  const { userAgent } = navigator;

  const match = osPatterns.find(([, pattern]) => pattern.test(userAgent));

  return match ? match[0] : "unknown";
};

/*
 * Returns the browser and its major version.
 */
const browser = (): BrowserInfo => {
  const { userAgent } = navigator;

  for (const [name, pattern] of browserPatterns) {
    const match = pattern.exec(userAgent);

    if (match) {
      return { name, majorVersion: Number(match[1]) };
    }
  }

  return { name: "unknown", majorVersion: null };
};

/*
 * Returns the type of the device.
 */
const device = (): DeviceType => {
  const { userAgent } = navigator;
  const osName = os();

  if (osName === "android") {
    return userAgent.includes("Mobile") ? "phone" : "tablet";
  }

  if (osName === "ios") {
    const screenSize = Math.min(screen.width, screen.height);

    return screenSize < minTabletScreenSize ? "phone" : "tablet";
  }

  return "desktop";
};

/**
 * Detects the operating system, the browser and the type of the device.
 */
export const platform = { os, browser, device };
