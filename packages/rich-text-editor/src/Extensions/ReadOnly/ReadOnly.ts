import { ReadOnly as ReadOnlyFactory, type ReadOnlySettings } from "@rangex/editor/read-only";

import { toolbarButtonsName } from "#constants";
import { ReadOnlyToolbarButton } from "#features";

import type { Extension } from "../_Utilities";

export const ReadOnly = (settings: ReadOnlySettings): Extension => {
  return {
    createAdapter: () => ReadOnlyFactory(settings),
    components: {
      toolbarButtons: {
        [toolbarButtonsName.readOnly]: ReadOnlyToolbarButton,
      },
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
