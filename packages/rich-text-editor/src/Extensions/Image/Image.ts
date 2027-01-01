import { Image as ImageFactory, type ImageSettings } from "@rangex/editor/image";

import { registerImageQuickActions } from "#features";

import type { Extension } from "../_Utilities";

export const Image = (settings: ImageSettings): Extension => {
  return {
    createAdapter: () => ImageFactory(settings),
    components: {},
    register: (editor) => {
      registerImageQuickActions({ editor });
    },
  };
};
