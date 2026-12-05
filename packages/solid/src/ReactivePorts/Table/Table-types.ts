import type {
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

export interface ReactiveTablePort {
  canInsert: Accessor<boolean>;
  sectionType: Accessor<TableSectionTypeState>;
  mergeSplit: Accessor<TableMergeSplitState>;
  insertDelete: Accessor<TableInsertDeleteState>;
  cellType: Accessor<TableCellTypeState>;
  verticalAlignment: Accessor<TableVerticalAlignmentState>;
  cellResizing: Accessor<TableCellResizingState>;
  clearContents: Accessor<TableClearContentsState>;
  widthMode: Accessor<TableWidthMode>;
  currentComponent: Accessor<HTMLElement | null>;
  isSelectionActive: Accessor<boolean>;
}
