import type {
  FocusParams,
  InitialEditorSettings,
  OnContentChangeCallbackFn,
  OnDestroyCallbackFn,
  ResolvePlaceholderFn,
} from "@rangex/editor";
import type {
  FailedStoredSnapshotValidation,
  LoadSnapshotResult,
  SnapshotSchema,
  StoredSnapshot,
} from "@rangex/editor/snapshot";

import type { ToolbarButtonsLayout } from "#constants";
import type { ThemeValue } from "#context";
import type { Extension } from "#extensions";

export type OnThemeUpdateCallbackFn = (theme: ThemeValue) => void;

export type OnLockedUpdateCallbackFn = (locked: boolean) => void;

export type OnSpellcheckUpdateCallbackFn = (spellcheck: boolean | null) => void;

export type OnLangUpdateCallbackFn = (lang: string | null) => void;

export interface RichTextEditor {
  readonly editorHost: HTMLDivElement;
  readonly editorStyle: CSSStyleSheet;
  readonly isEmpty: boolean;
  readonly theme: ThemeValue;
  readonly locked: boolean;
  readonly spellcheck: boolean | null;
  readonly lang: string | null;
  setTheme(theme: ThemeValue): void;
  setLocked(locked: boolean): void;
  setSpellcheck(spellcheck: boolean | null): void;
  setLang(lang: string | null): void;
  createStoredSnapshot(): StoredSnapshot;
  loadStoredSnapshot(storedSnapshot: StoredSnapshot): LoadSnapshotResult;
  onThemeUpdate(callback: OnThemeUpdateCallbackFn): () => void;
  onLockedUpdate(callback: OnLockedUpdateCallbackFn): () => void;
  onSpellcheckUpdate(callback: OnSpellcheckUpdateCallbackFn): () => void;
  onLangUpdate(callback: OnLangUpdateCallbackFn): () => void;
  onContentChange(callback: OnContentChangeCallbackFn): () => void;
  focus(params: FocusParams): void;
  readonly isDestroyed: boolean;
  destroy(): void;
  onDestroy(callback: OnDestroyCallbackFn): () => void;
}

export interface CreateRichTextEditorParams {
  licenseKey: string;
  storedSnapshot?: StoredSnapshot;
  snapshotSchema: SnapshotSchema;
  extensions: Extension[];
  toolbarButtonsLayout?: ToolbarButtonsLayout;
  theme?: ThemeValue;
  placeholder?: ResolvePlaceholderFn;
  settings?: InitialEditorSettings;
}

export interface CreateRichTextEditorResult {
  richTextEditor: RichTextEditor;
  storedSnapshotFailed: FailedStoredSnapshotValidation | null;
}
