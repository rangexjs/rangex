/*
 * The visible part of the page, above the virtual keyboard if it's open. hiddenHeight is how much of the page's height
 * is covered.
 */
export interface VisibleArea {
  left: number;
  bottom: number;
  width: number;
  hiddenHeight: number;
}

export interface WatchVirtualKeyboardParams {
  onUpdate: () => void;
  onKeyboardOpen: () => void;
}

export interface WatchVirtualKeyboardResult {
  getVisibleArea: () => VisibleArea;
  cleanup: () => void;
}

export interface VirtualKeyboardInternals {
  pageWidth: number;
  fullHeight: number;
  isKeyboardOpen: boolean;
}
