import {
  FindReplace as FindReplaceFactory,
  type FindReplaceSettings,
} from "@rangex/editor/find-replace";

import { FindReplaceDialog } from "#features";

import type { Extension } from "../_Utilities";

export const FindReplace = (settings: FindReplaceSettings): Extension => {
  return {
    createAdapter: () => FindReplaceFactory(settings),
    components: {
      dialogComponents: [FindReplaceDialog],
    },
  };
};
