/*
 * The part of the page that is visible above the virtual keyboard. hiddenHeight is how much of the page's height the
 * keyboard covers.
 */
export interface VisibleArea {
  left: number;
  bottom: number;
  width: number;
  hiddenHeight: number;
}

export type OnVirtualKeyboardUpdateFn = (visibleArea: VisibleArea | null) => void;

export interface WatchVirtualKeyboardParams {
  onUpdate: OnVirtualKeyboardUpdateFn;
}

export interface WatchVirtualKeyboardResult {
  initialVisibleArea: VisibleArea | null;
  cleanup: () => void;
}

export interface VirtualKeyboardInternals {
  pageWidth: number;
  fullHeight: number;
}

export interface GetVisibleAreaParams {
  visualViewport: VisualViewport;
  internals: VirtualKeyboardInternals;
}
