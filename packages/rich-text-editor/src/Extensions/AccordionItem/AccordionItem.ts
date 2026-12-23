import {
  AccordionItem as AccordionItemFactory,
  type AccordionItemSettings,
} from "@rangex/editor/accordion-item";

import { toolbarButtonsName } from "#constants";
import { CustomComponentToolbarButton } from "#features";

import type { Extension } from "../_Utilities";

export const AccordionItem = (settings: AccordionItemSettings): Extension => {
  return {
    createAdapter: () => AccordionItemFactory(settings),
    components: {
      toolbarButtons: {
        [toolbarButtonsName.customComponent]: CustomComponentToolbarButton,
      },
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
