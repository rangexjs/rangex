import { Symbols as SymbolsFactory, type SymbolsSettings } from "@rangex/editor/symbols";

import type { Extension } from "../_Utilities";

export const Symbols = (settings: SymbolsSettings): Extension => {
  return {
    createAdapter: () => SymbolsFactory(settings),
    components: {
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
