export type OSName = "ios" | "android" | "macos" | "windows" | "chromeos" | "linux" | "unknown";

export type DeviceType = "phone" | "tablet" | "desktop";

export type BrowserName =
  | "chrome"
  | "edge"
  | "firefox"
  | "opera"
  | "safari"
  | "samsung-internet"
  | "unknown";

export interface BrowserInfo {
  name: BrowserName;
  majorVersion: number | null;
}

export type OnPointerChangeFn = (isTouch: boolean) => void;
