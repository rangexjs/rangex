import type {
  FocusParams,
  OnContentChangeCallbackFn,
  ResolvePlaceholderFn,
  UpdateSettingsParams,
} from "@rangex/editor";
import type {
  FailedStoredSnapshotValidation,
  LoadSnapshotResult,
  SnapshotSchema,
  StoredSnapshot,
} from "@rangex/editor/snapshot";

import type { ToolbarButtonsLayout } from "#constants";
import type { Extension } from "#extensions";

import type { ThemeValue } from "../App/EditorContainer";

export type OnThemeUpdateCallbackFn = (theme: ThemeValue) => void;

export interface RichTextEditor {
  readonly editorHost: HTMLDivElement;
  readonly editorStyle: CSSStyleSheet;
  readonly isEmpty: boolean;
  theme: ThemeValue;
  createStoredSnapshot(): StoredSnapshot;
  loadStoredSnapshot(storedSnapshot: StoredSnapshot): LoadSnapshotResult;
  onThemeUpdate(callback: OnThemeUpdateCallbackFn): () => void;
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
  settings?: UpdateSettingsParams;
}

export interface CreateRichTextEditorResult {
  richTextEditor: RichTextEditor;
  storedSnapshotFailed: FailedStoredSnapshotValidation | null;
}
