import { createEditor } from "@rangex/editor";

import { defaultToolbarButtonsLayout } from "#constants";

import { getEditorStyles } from "../EngineStyles";
import { createEditorStyle } from "./CreateEditorStyle";
import type {
  CreateRichTextEditorParams,
  CreateRichTextEditorResult,
} from "./CreateRichTextEditor-types";
import { createRichTextEditorInstance } from "./CreateRichTextEditorInstance";
import { createStateEmitters } from "./CreateStateEmitters";
import { mountApp } from "./MountApp";
import { resolveExtensions } from "./ResolveExtensions";

export const createRichTextEditor = ({
  licenseKey,
  storedSnapshot,
  snapshotSchema,
  extensions,
  toolbarButtonsLayout = defaultToolbarButtonsLayout,
  theme,
  placeholder,
  settings,
}: CreateRichTextEditorParams): CreateRichTextEditorResult => {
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

  const stateEmitters = createStateEmitters({ theme });

  const { editorStyle, cleanup: editorStyleCleanup } = createEditorStyle({ containerStyles });

  const { editorHost, cleanup: appCleanup } = mountApp({
    editor,
    editorContainer,
    extensions,
    components,
    uiOptions,
    toolbarButtonsLayout,
    stateEmitters,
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
    stateEmitters,
    cleanupList,
  });

  return { richTextEditor, storedSnapshotFailed };
};
