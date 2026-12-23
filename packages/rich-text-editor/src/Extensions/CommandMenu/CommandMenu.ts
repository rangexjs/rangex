import {
  CommandMenu as CommandMenuFactory,
  type CommandMenuSettings,
} from "@rangex/editor/command-menu";

import { CommandMenuCaretMenu } from "#features";

import type { Extension } from "../_Utilities";

export const CommandMenu = (settings: CommandMenuSettings): Extension => {
  return {
    createAdapter: () => CommandMenuFactory(settings),
    components: {
      toolbarButtons: {},
      floatingComponents: [CommandMenuCaretMenu],
      statusBarComponents: [],
    },
  };
};
