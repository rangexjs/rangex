import type { RichTextEditor } from "../CreateRichTextEditor-types";
import type {
  CreateRichTextEditorInstanceParams,
  RichTextEditorInternals,
} from "./CreateRichTextEditorInstance-types";

/*
 * Builds the RichTextEditor object returned to the consumer. destroy() runs every cleanup in the given list, in order.
 * Calling it again does nothing. After destroy(), only isDestroyed can be read: the other members must not be used.
 *
 * Locking needs the ReadOnly extension: setting isLocked throws without it. Locking saves the user's read-only choice
 * and forces read-only on; unlocking restores the saved choice.
 */
export const createRichTextEditorInstance = ({
  editor,
  editorHost,
  editorStyle,
  stateEmitters,
  cleanupList,
}: CreateRichTextEditorInstanceParams): RichTextEditor => {
  const internals: RichTextEditorInternals = {
    isDestroyed: false,
    isEnabledBeforeLock: false,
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
      const theme = stateEmitters.theme.get();

      return theme;
    },

    set theme(value) {
      stateEmitters.theme.set(value);
    },

    get isLocked() {
      const isLocked = stateEmitters.isLocked.get();

      return isLocked;
    },

    set isLocked(value) {
      const { readOnly } = editor;

      if (!readOnly) {
        throw new Error("Locking the editor requires the ReadOnly extension.");
      }

      if (value === stateEmitters.isLocked.get()) {
        return;
      }

      if (value) {
        internals.isEnabledBeforeLock = readOnly.isEnabled;

        readOnly.toggle({ force: true });
      } else {
        readOnly.toggle({ force: internals.isEnabledBeforeLock });
      }

      stateEmitters.isLocked.set(value);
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
      const unsubscribe = stateEmitters.theme.subscribe(callback);

      return unsubscribe;
    },

    onIsLockedUpdate(callback) {
      const unsubscribe = stateEmitters.isLocked.subscribe(callback);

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
