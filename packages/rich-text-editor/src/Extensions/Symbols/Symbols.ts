import { Symbols as SymbolsFactory, type SymbolsSettings } from "@rangex/editor/symbols";

import { toolbarButtonsName } from "#constants";
import { SymbolsToolbarButton } from "#features";

import type { Extension } from "../_Utilities";

export const Symbols = (settings: SymbolsSettings): Extension => {
  return {
    createAdapter: () => SymbolsFactory(settings),
    components: {
      toolbarButtons: {
        [toolbarButtonsName.symbols]: SymbolsToolbarButton,
      },
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
