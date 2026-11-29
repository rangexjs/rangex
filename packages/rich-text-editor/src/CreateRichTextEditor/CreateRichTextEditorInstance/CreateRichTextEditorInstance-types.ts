import type { RangeXEditor } from "@rangex/editor";

import type { StateEmitter } from "#utilities";

import type { ThemeValue } from "../../App";

export interface CreateRichTextEditorInstanceParams {
  editor: RangeXEditor;
  editorHost: HTMLDivElement;
  editorStyle: CSSStyleSheet;
  themeState: StateEmitter<ThemeValue>;
  cleanupList: Set<() => void>;
}

export interface RichTextEditorInternals {
  isDestroyed: boolean;
}
