import { Mention as MentionFactory, type MentionSettings } from "@rangex/editor/mention";

import { MentionCaretMenu } from "#features";

import type { Extension } from "../_Utilities";
import type { MentionUISettings } from "./Mention-types";

export const Mention = (settings: MentionSettings, uiSettings: MentionUISettings): Extension => {
  return {
    createAdapter: () => MentionFactory(settings),
    components: {
      toolbarButtons: {},
      floatingComponents: [MentionCaretMenu],
      statusBarComponents: [],
    },
    uiOptions: {
      mention: uiSettings,
    },
  };
};
