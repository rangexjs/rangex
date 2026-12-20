import type {
  TableAxis,
  TableCellResizingState,
  TableCellTypeState,
  TableClearContentsState,
  TableInsertDeleteState,
  TableMergeSplitState,
  TableSectionTypeState,
  TableVerticalAlignmentState,
  TableWidthMode,
} from "@rangex/editor/table";
import type { Accessor } from "solid-js";

export interface ReactiveTableHandle {
  widthMode: Accessor<TableWidthMode>;
  quickActionsOpen: Accessor<boolean>;
  contextMenuOpen: Accessor<boolean>;
  gripsOpen: Accessor<boolean>;
  lockedGrip: Accessor<TableAxis | null>;
  sectionType: Accessor<TableSectionTypeState>;
  mergeSplit: Accessor<TableMergeSplitState>;
  insertDelete: Accessor<TableInsertDeleteState>;
  cellType: Accessor<TableCellTypeState>;
  verticalAlignment: Accessor<TableVerticalAlignmentState>;
  cellResizing: Accessor<TableCellResizingState>;
  clearContents: Accessor<TableClearContentsState>;
}
