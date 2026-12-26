import { Table as TableFactory, type TableSettings } from "@rangex/editor/table";

import { registerTableElements } from "#features";

import type { Extension } from "../_Utilities";

export const Table = (settings: TableSettings): Extension => {
  return {
    createAdapter: () => TableFactory(settings),
    components: {
      floatingComponents: [],
      statusBarComponents: [],
    },
    register: (editor) => {
      registerTableElements({ editor });
    },
  };
};
