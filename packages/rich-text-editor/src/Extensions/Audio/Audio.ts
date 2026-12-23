import { Audio as AudioFactory, type AudioSettings } from "@rangex/editor/audio";

import { registerAudioQuickActions } from "#features";

import type { Extension } from "../_Utilities";

export const Audio = (settings: AudioSettings): Extension => {
  return {
    createAdapter: () => AudioFactory(settings),
    components: {
      toolbarButtons: {},
      floatingComponents: [],
      statusBarComponents: [],
    },
    register: (editor) => {
      registerAudioQuickActions({ editor });
    },
  };
};
