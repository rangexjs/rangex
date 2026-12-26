import type { RangeXEditor } from "#rangex-editor";

import type { FollowCaretResult } from "./FollowCaret";
import type { VisibleArea } from "./WatchVirtualKeyboard";

export interface CreateMobileBarParams {
  editor: RangeXEditor;
  editorContainer: HTMLElement;
}

export interface CreateMobileBarResult {
  element: HTMLElement;
  cleanup: () => void;
}

export interface UpdateBarParams extends CreateMobileBarParams {
  bar: HTMLElement;
  caretFollower: FollowCaretResult | null;
  getVisibleArea: () => VisibleArea;
}

export interface IsBarNeededParams {
  editor: RangeXEditor;
  bar: HTMLElement;
}

export interface CloseBarParams {
  editorContainer: HTMLElement;
  bar: HTMLElement;
}

export interface MobileBarInternals {
  isScrollPending: boolean;
}
