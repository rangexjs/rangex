import { Mention as MentionFactory } from "@rangex/editor/mention";

import { MentionCaretMenu } from "#features";

import type { Extension } from "../_Utilities";
import type { MentionExtensionSettings, MentionUISettings } from "./Mention-types";

export const Mention = (
  settings: MentionExtensionSettings,
  uiSettings: MentionUISettings,
): Extension => {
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
