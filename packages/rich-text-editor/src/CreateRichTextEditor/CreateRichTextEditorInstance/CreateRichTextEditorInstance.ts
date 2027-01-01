import type { RichTextEditor } from "../CreateRichTextEditor-types";
import type {
  CreateRichTextEditorInstanceParams,
  RichTextEditorInternals,
} from "./CreateRichTextEditorInstance-types";

/*
 * Builds the RichTextEditor object returned to the consumer. destroy() runs every cleanup in the given list, in order.
 * One of them destroys the editor, which calls the onDestroy() callbacks first: the UI is already removed then, but the
 * object can still be used. Calling destroy() again does nothing. After it, only isDestroyed can be read: the other
 * members must not be used.
 *
 * Locking needs the ReadOnly extension: setLocked() throws without it. Locking saves the user's read-only choice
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
    enabledBeforeLock: false,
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

    setTheme(theme) {
      stateEmitters.theme.set(theme);
    },

    get locked() {
      const locked = stateEmitters.locked.get();

      return locked;
    },

    setLocked(locked) {
      const { readOnly } = editor;

      if (!readOnly) {
        throw new Error("Locking the editor requires the ReadOnly extension.");
      }

      if (locked === stateEmitters.locked.get()) {
        return;
      }

      if (locked) {
        internals.enabledBeforeLock = readOnly.enabled.get();

        readOnly.enabled.set(true);
      } else {
        readOnly.enabled.set(internals.enabledBeforeLock);
      }

      stateEmitters.locked.set(locked);
    },

    get spellcheck() {
      const spellcheck = editor.settings.spellcheck.get();

      return spellcheck;
    },

    setSpellcheck(spellcheck) {
      editor.settings.spellcheck.set(spellcheck);
    },

    get lang() {
      const lang = editor.settings.lang.get();

      return lang;
    },

    setLang(lang) {
      editor.settings.lang.set(lang);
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

    onLockedUpdate(callback) {
      const unsubscribe = stateEmitters.locked.subscribe(callback);

      return unsubscribe;
    },

    onSpellcheckUpdate(callback) {
      const unsubscribe = editor.settings.spellcheck.subscribe(callback);

      return unsubscribe;
    },

    onLangUpdate(callback) {
      const unsubscribe = editor.settings.lang.subscribe(callback);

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

    onDestroy(callback) {
      const unsubscribe = editor.onDestroy(callback);

      return unsubscribe;
    },
  };

  return richTextEditor;
};
