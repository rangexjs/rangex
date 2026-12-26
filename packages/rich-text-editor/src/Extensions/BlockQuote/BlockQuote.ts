import {
  BlockQuote as BlockQuoteFactory,
  type BlockQuoteSettings,
} from "@rangex/editor/block-quote";

import type { Extension } from "../_Utilities";

export const BlockQuote = (settings: BlockQuoteSettings): Extension => {
  return {
    createAdapter: () => BlockQuoteFactory(settings),
    components: {
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
