import type {
  TableAxis,
  TableCellResizingState,
  TableCellSelectionState,
  TableCellTypeState,
  TableClearContentsState,
  TableHeaderColumnState,
  TableInsertDeleteState,
  TableLimitReachedState,
  TableMergeSplitState,
  TableSectionTypeState,
  TableVerticalAlignmentState,
  TableWidthMode,
} from "@rangex/editor/table";
import type { Accessor } from "solid-js";

export interface ReactiveTableHandle {
  widthMode: Accessor<TableWidthMode>;
  limitReached: Accessor<TableLimitReachedState>;
  quickActionsOpen: Accessor<boolean>;
  contextMenuOpen: Accessor<boolean>;
  gripsOpen: Accessor<boolean>;
  lockedGrip: Accessor<TableAxis | null>;
  cellSelectionActive: Accessor<boolean>;
  sectionType: Accessor<TableSectionTypeState>;
  mergeSplit: Accessor<TableMergeSplitState>;
  insertDelete: Accessor<TableInsertDeleteState>;
  cellType: Accessor<TableCellTypeState>;
  headerColumn: Accessor<TableHeaderColumnState>;
  verticalAlignment: Accessor<TableVerticalAlignmentState>;
  cellResizing: Accessor<TableCellResizingState>;
  clearContents: Accessor<TableClearContentsState>;
  cellSelection: Accessor<TableCellSelectionState>;
}
