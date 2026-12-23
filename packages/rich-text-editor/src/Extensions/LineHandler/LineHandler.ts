import {
  LineHandler as LineHandlerFactory,
  type LineHandlerSettings,
} from "@rangex/editor/line-handler";

import { LineHandlerOverlay } from "#features";

import type { Extension } from "../_Utilities";

export const LineHandler = (settings: LineHandlerSettings): Extension => {
  return {
    createAdapter: () => LineHandlerFactory(settings),
    components: {
      toolbarButtons: {},
      floatingComponents: [LineHandlerOverlay],
      statusBarComponents: [],
    },
  };
};
