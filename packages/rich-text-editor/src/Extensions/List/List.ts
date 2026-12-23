import { List as ListFactory, type ListSettings } from "@rangex/editor/list";

import { toolbarButtonsName } from "#constants";
import { OrderedListToolbarButton, UnorderedListToolbarButton } from "#features";

import type { Extension } from "../_Utilities";

export const List = (settings: ListSettings): Extension => {
  return {
    createAdapter: () => ListFactory(settings),
    components: {
      toolbarButtons: {
        [toolbarButtonsName.orderedList]: OrderedListToolbarButton,
        [toolbarButtonsName.unorderedList]: UnorderedListToolbarButton,
      },
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
