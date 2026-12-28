import type { RangeXEditor } from "@rangex/editor";

import type { KeyboardNavigation } from "../../_Utilities";

export interface HandleKeyboardNavigationParams {
  event: KeyboardEvent;
  editorContainer: HTMLElement;
  keyboardNavigation: KeyboardNavigation;
  editor: RangeXEditor;
}

export interface FocusToolbarParams {
  editorContainer: HTMLElement;
  keyboardNavigation: KeyboardNavigation;
}

export interface HandleEscapeParams {
  event: KeyboardEvent;
  editorContainer: HTMLElement;
  keyboardNavigation: KeyboardNavigation;
  editor: RangeXEditor;
}

export interface HandleTabParams {
  event: KeyboardEvent;
  editorContainer: HTMLElement;
  keyboardNavigation: KeyboardNavigation;
}

type ArrowKey = "ArrowLeft" | "ArrowRight" | "Home" | "End";

export interface HandleArrowParams {
  event: KeyboardEvent;
  key: ArrowKey;
  keyboardNavigation: KeyboardNavigation;
}

export interface IsMovingCursorParams {
  key: ArrowKey;
  control: HTMLElement;
}
