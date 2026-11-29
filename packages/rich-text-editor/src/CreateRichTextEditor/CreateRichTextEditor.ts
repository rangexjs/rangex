import { createEditor } from "@rangex/editor";
import { createSignal } from "solid-js";

import type { ThemeValue } from "../App";
import { getEditorStyles } from "../EngineStyles";
import { defaultToolbarButtonsLayout } from "./_Utilities";
import { createEditorStyle } from "./CreateEditorStyle";
import type {
  CreateRichTextEditorParams,
  CreateRichTextEditorResult,
} from "./CreateRichTextEditor-types";
import { createRichTextEditorInstance } from "./CreateRichTextEditorInstance";
import { mountApp } from "./MountApp";
import { resolveExtensions } from "./ResolveExtensions";

export const createRichTextEditor = ({
  licenseKey,
  storedSnapshot,
  snapshotSchema,
  extensions,
  toolbarButtonsLayout = defaultToolbarButtonsLayout,
  theme: initialTheme = "system",
  placeholder,
  settings,
}: CreateRichTextEditorParams): CreateRichTextEditorResult => {
  const [theme, setTheme] = createSignal<ThemeValue>(initialTheme);

  const { adapters, components, uiOptions } = resolveExtensions({ extensions });

  const styles = getEditorStyles();

  const { editor, editorContainer, containerStyles, storedSnapshotFailed } = createEditor({
    licenseKey,
    storedSnapshot,
    snapshotSchema,
    adapters,
    styles,
    placeholder,
    settings,
  });

  const { editorStyle, cleanup: editorStyleCleanup } = createEditorStyle({ containerStyles });

  const { editorHost, cleanup: appCleanup } = mountApp({
    editor,
    editorContainer,
    extensions,
    components,
    uiOptions,
    toolbarButtonsLayout,
    theme,
    onThemeChange: setTheme,
  });

  const editorCleanup = () => {
    editor.destroy();
  };

  const cleanupList = new Set<() => void>();

  cleanupList.add(appCleanup);
  cleanupList.add(editorCleanup);
  cleanupList.add(editorStyleCleanup);

  const richTextEditor = createRichTextEditorInstance({
    editor,
    editorHost,
    editorStyle,
    theme,
    setTheme,
    cleanupList,
  });

  return { richTextEditor, storedSnapshotFailed };
};
