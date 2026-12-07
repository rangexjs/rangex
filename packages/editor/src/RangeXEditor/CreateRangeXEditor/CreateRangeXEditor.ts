import {
  createContentNamespace,
  createLiveRegionNamespace,
  createSelectionNamespace,
  createSettingsNamespace,
  createSnapshotNamespace,
} from "../Namespaces";
import type { RangeXEditor } from "../RangeXEditor-types";
import type { CreateRangeXEditorParams, RangeXEditorInternals } from "./CreateRangeXEditor-types";

/*
 * Builds the RangeXEditor instance: its namespaces and lifecycle methods. Adapters add their public ports to it later.
 * destroy() runs every cleanup in the given list, including the ones added after this call, then destroys the engine.
 * Calling it again does nothing. After destroy(), only isDestroyed can be read: the namespaces and ports must not be
 * used.
 */
export const createRangeXEditor = ({
  editorAPI,
  floatingContainer,
  snapshotSchema,
  settings: initialSettings,
  cleanupList,
}: CreateRangeXEditorParams): RangeXEditor => {
  const content = createContentNamespace({ editorAPI });

  const selection = createSelectionNamespace({ editorAPI });

  const snapshot = createSnapshotNamespace({ editorAPI, snapshotSchema });

  const settings = createSettingsNamespace({ editorAPI, initialSettings });

  const liveRegion = createLiveRegionNamespace({ floatingContainer });

  const internals: RangeXEditorInternals = {
    isDestroyed: false,
  };

  const editor: RangeXEditor = {
    get content() {
      return content;
    },

    get selection() {
      return selection;
    },

    get snapshot() {
      return snapshot;
    },

    get settings() {
      return settings;
    },

    get liveRegion() {
      return liveRegion;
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

      editorAPI.destroy();
    },
  };

  return editor;
};
