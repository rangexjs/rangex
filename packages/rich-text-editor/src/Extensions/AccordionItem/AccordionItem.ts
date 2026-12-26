import {
  AccordionItem as AccordionItemFactory,
  type AccordionItemSettings,
} from "@rangex/editor/accordion-item";

import type { Extension } from "../_Utilities";

export const AccordionItem = (settings: AccordionItemSettings): Extension => {
  return {
    createAdapter: () => AccordionItemFactory(settings),
    components: {
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
