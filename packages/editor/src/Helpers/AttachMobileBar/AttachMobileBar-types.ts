import type { RangeXEditor } from "#rangex-editor";

import type { FollowCaretResult } from "./FollowCaret";
import type { VisibleArea } from "./WatchVirtualKeyboard";

export interface AttachMobileBarParams {
  editor: RangeXEditor;
  editorContainer: HTMLElement;
  bar: HTMLElement;
}

export interface MobileBarInternals {
  isFocused: boolean;
  keyboardArea: VisibleArea | null;
}

export interface UpdateBarParams extends AttachMobileBarParams {
  caretFollower: FollowCaretResult | null;
  internals: MobileBarInternals;
}

export interface CloseBarParams {
  editorContainer: HTMLElement;
  bar: HTMLElement;
}
