import { flush } from "solid-js";

import type { RichTextEditor } from "../CreateRichTextEditor-types";
import type {
  CreateRichTextEditorInstanceParams,
  RichTextEditorInternals,
} from "./CreateRichTextEditorInstance-types";

/*
 * Builds the RichTextEditor object returned to the consumer. destroy() runs every cleanup in the given list, in order.
 * Calling it again does nothing.
 */
export const createRichTextEditorInstance = ({
  editor,
  editorHost,
  editorStyle,
  theme,
  setTheme,
  cleanupList,
}: CreateRichTextEditorInstanceParams): RichTextEditor => {
  const internals: RichTextEditorInternals = {
    isDestroyed: false,
  };

  const richTextEditor: RichTextEditor = {
    get editorHost() {
      return editorHost;
    },

    get editorStyle() {
      return editorStyle;
    },

    get isEmpty() {
      const { isEmpty } = editor.content;

      return isEmpty;
    },

    get theme() {
      return theme();
    },

    set theme(value) {
      setTheme(value);
      flush();
    },

    createStoredSnapshot() {
      const storedSnapshot = editor.snapshot.create();

      return storedSnapshot;
    },

    loadStoredSnapshot(storedSnapshot) {
      const loadSnapshotResult = editor.snapshot.load(storedSnapshot);

      return loadSnapshotResult;
    },

    onContentChange(callback) {
      const unsubscribe = editor.content.onChange(callback);

      return unsubscribe;
    },

    focus(params) {
      editor.selection.focus(params);
    },

    destroy() {
      if (internals.isDestroyed) {
        return;
      }

      internals.isDestroyed = true;

      for (const cleanup of cleanupList) {
        cleanup();
      }
    },
  };

  return richTextEditor;
};
