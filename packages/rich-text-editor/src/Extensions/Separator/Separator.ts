import { Separator as SeparatorFactory, type SeparatorSettings } from "@rangex/editor/separator";

import { toolbarButtonsName } from "#constants";
import { CustomComponentToolbarButton } from "#features";

import type { Extension } from "../_Utilities";

export const Separator = (settings: SeparatorSettings): Extension => {
  return {
    createAdapter: () => SeparatorFactory(settings),
    components: {
      toolbarButtons: {
        [toolbarButtonsName.customComponent]: CustomComponentToolbarButton,
      },
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
