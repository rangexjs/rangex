import { Separator as SeparatorFactory, type SeparatorSettings } from "@rangex/editor/separator";

import type { Extension } from "../_Utilities";

export const Separator = (settings: SeparatorSettings): Extension => {
  return {
    createAdapter: () => SeparatorFactory(settings),
    components: {
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
