import { Link as LinkFactory, type LinkSettings } from "@rangex/editor/link";

import { toolbarButtonsName } from "#constants";
import { LinkSelectionMenu, LinkToolbarButton, registerLinkMenu } from "#features";

import type { Extension } from "../_Utilities";

export const Link = (settings: LinkSettings): Extension => {
  return {
    createAdapter: () => LinkFactory(settings),
    components: {
      toolbarButtons: {
        [toolbarButtonsName.link]: LinkToolbarButton,
      },
      floatingComponents: [LinkSelectionMenu],
      statusBarComponents: [],
    },
    register: (editor) => {
      registerLinkMenu({ editor });
    },
  };
};
