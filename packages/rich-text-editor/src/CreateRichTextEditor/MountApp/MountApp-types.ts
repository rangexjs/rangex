import type { RangeXEditor } from "@rangex/editor";

import type { ToolbarButtonsLayout } from "#constants";
import type { UIOptions } from "#context";
import type { Extension, ExtensionComponents } from "#extensions";
import type { StateEmitter } from "#utilities";

import type { ThemeValue } from "../../App";

export interface MountAppParams {
  editor: RangeXEditor;
  editorContainer: HTMLDivElement;
  extensions: Extension[];
  components: ExtensionComponents;
  uiOptions: UIOptions;
  toolbarButtonsLayout: ToolbarButtonsLayout;
  themeState: StateEmitter<ThemeValue>;
}

export interface MountAppResult {
  editorHost: HTMLDivElement;
  cleanup: () => void;
}

export interface MountAppInternals {
  isDisposed: boolean;
  dispose: (() => void) | null;
}
