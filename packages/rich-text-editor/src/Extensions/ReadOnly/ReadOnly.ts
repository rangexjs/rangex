import { ReadOnly as ReadOnlyFactory, type ReadOnlySettings } from "@rangex/editor/read-only";

import type { Extension } from "../_Utilities";

export const ReadOnly = (settings: ReadOnlySettings): Extension => {
  return {
    createAdapter: () => ReadOnlyFactory(settings),
    components: {
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
