import { Video as VideoFactory, type VideoSettings } from "@rangex/editor/video";

import { registerVideoQuickActions } from "#features";

import type { Extension } from "../_Utilities";

export const Video = (settings: VideoSettings): Extension => {
  return {
    createAdapter: () => VideoFactory(settings),
    components: {},
    register: (editor) => {
      registerVideoQuickActions({ editor });
    },
  };
};
