import type { RangeXEditor } from "@rangex/editor";

import type { AppStateEmitters } from "../CreateStateEmitters";

export interface CreateRichTextEditorInstanceParams {
  editor: RangeXEditor;
  editorHost: HTMLDivElement;
  editorStyle: CSSStyleSheet;
  stateEmitters: AppStateEmitters;
  cleanupList: Set<() => void>;
}

export interface RichTextEditorInternals {
  isDestroyed: boolean;
  isEnabledBeforeLock: boolean;
}
