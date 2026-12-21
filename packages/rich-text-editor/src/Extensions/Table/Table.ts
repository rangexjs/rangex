import { Table as TableFactory } from "@rangex/editor/table";

import { toolbarButtonsName } from "#constants";
import { registerTableElements, registerTableQuickActions, TableToolbarButton } from "#features";

import type { Extension } from "../_Utilities";
import type { TableExtensionSettings } from "./Table-types";

export const Table = (settings: TableExtensionSettings): Extension => {
  return {
    createAdapter: () => TableFactory(settings),
    components: {
      toolbarButtons: {
        [toolbarButtonsName.table]: TableToolbarButton,
      },
      floatingComponents: [],
      statusBarComponents: [],
    },
    register: (editor) => {
      registerTableElements({ editor });

      registerTableQuickActions({ editor });
    },
  };
};
