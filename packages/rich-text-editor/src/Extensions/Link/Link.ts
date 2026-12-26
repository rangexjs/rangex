import { Link as LinkFactory, type LinkSettings } from "@rangex/editor/link";

import { LinkSelectionMenu, registerLinkMenu } from "#features";

import type { Extension } from "../_Utilities";

export const Link = (settings: LinkSettings): Extension => {
  return {
    createAdapter: () => LinkFactory(settings),
    components: {
      floatingComponents: [LinkSelectionMenu],
      statusBarComponents: [],
    },
    register: (editor) => {
      registerLinkMenu({ editor });
    },
  };
};
