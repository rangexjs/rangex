import type { RangeXEditor } from "@rangex/editor";
import type { Accessor, Setter } from "solid-js";

import type { ThemeValue } from "../../App";

export interface CreateRichTextEditorInstanceParams {
  editor: RangeXEditor;
  editorHost: HTMLDivElement;
  editorStyle: CSSStyleSheet;
  theme: Accessor<ThemeValue>;
  setTheme: Setter<ThemeValue>;
  cleanupList: Set<() => void>;
}

export interface RichTextEditorInternals {
  isDestroyed: boolean;
}
