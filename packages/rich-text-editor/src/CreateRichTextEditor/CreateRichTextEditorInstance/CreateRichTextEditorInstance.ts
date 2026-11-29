import type { RichTextEditor } from "../CreateRichTextEditor-types";
import type {
  CreateRichTextEditorInstanceParams,
  RichTextEditorInternals,
} from "./CreateRichTextEditorInstance-types";

/*
 * Builds the RichTextEditor object returned to the consumer. destroy() runs every cleanup in the given list, in order.
 * Calling it again does nothing. After destroy(), only isDestroyed can be read: the other members must not be used,
 * except setting the theme, which does nothing.
 */
export const createRichTextEditorInstance = ({
  editor,
  editorHost,
  editorStyle,
  themeState,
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
      const theme = themeState.get();

      return theme;
    },

    set theme(value) {
      themeState.set(value);
    },

    createStoredSnapshot() {
      const storedSnapshot = editor.snapshot.create();

      return storedSnapshot;
    },

    loadStoredSnapshot(storedSnapshot) {
      const loadSnapshotResult = editor.snapshot.load(storedSnapshot);

      return loadSnapshotResult;
    },

    onThemeUpdate(callback) {
      const unsubscribe = themeState.subscribe(callback);

      return unsubscribe;
    },

    onContentChange(callback) {
      const unsubscribe = editor.content.onChange(callback);

      return unsubscribe;
    },

    focus(params) {
      editor.selection.focus(params);
    },

    get isDestroyed() {
      return internals.isDestroyed;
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
