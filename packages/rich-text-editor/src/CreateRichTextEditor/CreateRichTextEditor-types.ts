import type {
  FocusParams,
  InitialEditorSettings,
  OnContentChangeCallbackFn,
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

export interface RichTextEditor {
  readonly editorHost: HTMLDivElement;
  readonly editorStyle: CSSStyleSheet;
  readonly isEmpty: boolean;
  readonly theme: ThemeValue;
  readonly locked: boolean;
  setTheme(theme: ThemeValue): void;
  setLocked(locked: boolean): void;
  createStoredSnapshot(): StoredSnapshot;
  loadStoredSnapshot(storedSnapshot: StoredSnapshot): LoadSnapshotResult;
  onThemeUpdate(callback: OnThemeUpdateCallbackFn): () => void;
  onLockedUpdate(callback: OnLockedUpdateCallbackFn): () => void;
  onContentChange(callback: OnContentChangeCallbackFn): () => void;
  focus(params: FocusParams): void;
  readonly isDestroyed: boolean;
  destroy(): void;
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
