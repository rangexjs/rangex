import { Table as TableFactory, type TableSettings } from "@rangex/editor/table";

import { toolbarButtonsName } from "#constants";
import { registerTableElements, TableToolbarButton } from "#features";

import type { Extension } from "../_Utilities";

export const Table = (settings: TableSettings): Extension => {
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
    },
  };
};
