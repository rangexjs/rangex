import {
  BlockQuote as BlockQuoteFactory,
  type BlockQuoteSettings,
} from "@rangex/editor/block-quote";

import { toolbarButtonsName } from "#constants";
import { BlockQuoteToolbarButton } from "#features";

import type { Extension } from "../_Utilities";

export const BlockQuote = (settings: BlockQuoteSettings): Extension => {
  return {
    createAdapter: () => BlockQuoteFactory(settings),
    components: {
      toolbarButtons: {
        [toolbarButtonsName.blockQuote]: BlockQuoteToolbarButton,
      },
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
