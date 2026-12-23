import { Shortcuts as ShortcutsFactory, type ShortcutsSettings } from "@rangex/editor/shortcuts";

import type { Extension } from "../_Utilities";

export const Shortcuts = (settings: ShortcutsSettings): Extension => {
  return {
    createAdapter: () => ShortcutsFactory(settings),
    components: {
      toolbarButtons: {},
      floatingComponents: [],
      statusBarComponents: [],
    },
  };
};
