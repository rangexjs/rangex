import { UndoRedo as UndoRedoFactory, type UndoRedoSettings } from "@rangex/editor/undo-redo";

import type { Extension } from "../_Utilities";

export const UndoRedo = (settings: UndoRedoSettings): Extension => {
  return {
    createAdapter: () => UndoRedoFactory(settings),
    components: {
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
