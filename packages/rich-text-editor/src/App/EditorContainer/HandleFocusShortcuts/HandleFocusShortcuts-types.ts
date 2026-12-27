import type { RangeXEditor } from "@rangex/editor";

export interface HandleFocusShortcutsParams {
  event: KeyboardEvent;
  toolbar: HTMLElement;
  editor: RangeXEditor;
}
