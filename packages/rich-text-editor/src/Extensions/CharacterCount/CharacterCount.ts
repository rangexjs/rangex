import { CharacterCount as CharacterCountFactory } from "@rangex/editor/character-count";

import { CharacterCountStatusBarItem } from "#features";

import type { Extension } from "../_Utilities";
import type { CharacterCountExtensionSettings } from "./CharacterCount-types";

export const CharacterCount = (settings: CharacterCountExtensionSettings): Extension => {
  return {
    createAdapter: () => CharacterCountFactory(settings),
    components: {
      toolbarButtons: {},
      floatingComponents: [],
      statusBarComponents: [CharacterCountStatusBarItem],
    },
  };
};
