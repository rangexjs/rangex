import type { NavigationControls } from "./GetNavigationControls";

export interface SetToolbarParams {
  toolbar: HTMLElement;
}

export interface GetControlsParams {
  scope?: HTMLElement;
}

export interface KeyboardNavigation {
  readonly lastFocusedControl: HTMLElement | null;
  set(params: SetToolbarParams): void;
  getControls(params: GetControlsParams): HTMLElement[];
  getNavigationControls(): NavigationControls | null;
}

export interface KeyboardNavigationInternals {
  toolbar: HTMLElement | null;
  lastFocusedControl: HTMLElement | null;
}

export interface RecordFocusedControlParams {
  event: FocusEvent;
  internals: KeyboardNavigationInternals;
}
