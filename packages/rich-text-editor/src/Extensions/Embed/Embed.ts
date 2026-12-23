import { Embed as EmbedFactory, type EmbedSettings } from "@rangex/editor/embed";

import { registerEmbedQuickActions } from "#features";

import type { Extension } from "../_Utilities";

export const Embed = (settings: EmbedSettings): Extension => {
  return {
    createAdapter: () => EmbedFactory(settings),
    components: {
      toolbarButtons: {},
      floatingComponents: [],
      statusBarComponents: [],
    },
    register: (editor) => {
      registerEmbedQuickActions({ editor });
    },
  };
};
