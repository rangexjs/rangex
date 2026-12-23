import { UndoRedo as UndoRedoFactory, type UndoRedoSettings } from "@rangex/editor/undo-redo";

import { toolbarButtonsName } from "#constants";
import { HistoryBackToolbarButton, HistoryForwardToolbarButton } from "#features";

import type { Extension } from "../_Utilities";

export const UndoRedo = (settings: UndoRedoSettings): Extension => {
  return {
    createAdapter: () => UndoRedoFactory(settings),
    components: {
      toolbarButtons: {
        [toolbarButtonsName.historyBack]: HistoryBackToolbarButton,
        [toolbarButtonsName.historyForward]: HistoryForwardToolbarButton,
      },
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
