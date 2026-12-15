import { createUndoRedoAdapter, type UndoRedoSettings } from "#adapters/UndoRedo";
import { configureUndoRedo } from "#features";

import type { AdapterFactoryFn } from "../_Utilities";

export const UndoRedo: AdapterFactoryFn<UndoRedoSettings> = (settings) => {
  return (options, { editor }) => {
    const adapter = createUndoRedoAdapter(settings, options);

    editor.undoRedo = adapter.publicPort;

    return {
      configure({ editorAPI }) {
        const cleanup = configureUndoRedo({
          componentsStore: options.componentsStore,
          editorStore: options.editorStore,
          configPort: adapter.configPort,
          editorAPI,
        });

        return () => {
          cleanup();
        };
      },
    };
  };
};
