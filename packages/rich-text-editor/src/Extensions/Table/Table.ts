import { Table as TableFactory } from "@rangex/editor/table";

import { toolbarButtonsName } from "#constants";
import type { TableContextMenuUIOptions } from "#context";
import {
  TableContextMenu,
  TableEdgeHandles,
  TableGrips,
  TableQuickActions,
  TableToolbarButton,
} from "#features";

import type { Extension } from "../_Utilities";
import type { TableExtensionSettings } from "./Table-types";

const defaultContextMenu: Required<TableContextMenuUIOptions> = {
  sectionType: ["header", "body", "footer"],
  mergeSplit: ["mergeSelected", "splitFully"],
  insertDelete: [
    "insertRowAbove",
    "insertRowBelow",
    "insertColumnLeft",
    "insertColumnRight",
    "deleteRow",
    "deleteColumn",
  ],
  cellType: ["header", "data"],
  verticalAlignment: ["start", "center", "end"],
  cellResizing: ["equalizeColumns", "minimizeRows"],
  clearContents: true,
};

export const Table = (settings: TableExtensionSettings): Extension => {
  const { contextMenu, ...adapterSettings } = settings;

  return {
    createAdapter: () => TableFactory(adapterSettings),
    components: {
      toolbarButtons: {
        [toolbarButtonsName.table]: TableToolbarButton,
      },
      floatingComponents: [TableContextMenu, TableQuickActions, TableEdgeHandles, TableGrips],
      statusBarComponents: [],
    },
    uiOptions: {
      table: {
        contextMenu: { ...defaultContextMenu, ...contextMenu },
      },
    },
  };
};
