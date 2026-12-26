import { List as ListFactory, type ListSettings } from "@rangex/editor/list";

import type { Extension } from "../_Utilities";

export const List = (settings: ListSettings): Extension => {
  return {
    createAdapter: () => ListFactory(settings),
    components: {
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
