import {
  CharacterCount as CharacterCountFactory,
  type CharacterCountSettings,
} from "@rangex/editor/character-count";

import { CharacterCountStatusBarItem } from "#features";

import type { Extension } from "../_Utilities";

export const CharacterCount = (settings: CharacterCountSettings): Extension => {
  return {
    createAdapter: () => CharacterCountFactory(settings),
    components: {
      toolbarButtons: {},
      floatingComponents: [],
      statusBarComponents: [CharacterCountStatusBarItem],
    },
  };
};
