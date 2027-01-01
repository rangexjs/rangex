import type {
  BlockComponent,
  EditorAPI,
  Table,
  TableCell,
  TableStructureChangeTables,
} from "@rangex/core";

import type { TableAxis, TableConfigHandle } from "#adapters/Table";
import type { EditorStore } from "#editor-store";
import type { AnchoredOverlayController, OnAnchoredOverlayToggleFn } from "#engine-links";
import type { Emitter } from "#utilities";

export type GripAnchorControllers = Record<TableAxis, AnchoredOverlayController>;

export interface GripEdgeCells {
  firstCell: TableCell;
  lastCell: TableCell;
}

export interface GripLock {
  axis: TableAxis;
  tableCell: TableCell;
  rowIndex: number;
  colIndex: number;
}

export type GripsShownEdgeCells = Record<TableAxis, GripEdgeCells | null>;

export interface GripsInternals {
  lock: GripLock | null;
  shownEdgeCells: GripsShownEdgeCells;
}

export interface CreateGripAnchorControllersParams {
  configHandle: TableConfigHandle;
  onToggle: OnAnchoredOverlayToggleFn;
}

export type CreateGripAnchorControllersResult = GripAnchorControllers;

export interface GetFullAxisBoundsParams {
  table: Table;
  tableCells: TableCell[];
  axis: TableAxis;
}

export interface GetFullAxisBoundsResult {
  startRowIndex: number;
  endRowIndex: number;
  startColIndex: number;
  endColIndex: number;
}

export interface GetGripEdgeCellsParams {
  table: Table;
  tableCells: TableCell[];
  axis: TableAxis;
}

export type GetGripEdgeCellsResult = GripEdgeCells;

export interface ShowGripParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  anchorControllers: GripAnchorControllers;
  shownEdgeCells: GripsShownEdgeCells;
  axis: TableAxis;
  table: Table;
  edgeCells: GripEdgeCells;
}

export interface HideGripsParams {
  anchorControllers: GripAnchorControllers;
  shownEdgeCells: GripsShownEdgeCells;
}

export interface IsGripMoveParams {
  anchorControllers: GripAnchorControllers;
  axis: TableAxis;
  currentEdgeCells: GripEdgeCells | null;
  nextEdgeCells: GripEdgeCells;
}

export interface ShowGripsParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  anchorControllers: GripAnchorControllers;
  shownEdgeCells: GripsShownEdgeCells;
  tableCell: TableCell;
}

export interface ShowLockedGripParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  anchorControllers: GripAnchorControllers;
  shownEdgeCells: GripsShownEdgeCells;
  lock: GripLock;
}

export interface UnlockGripParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  anchorControllers: GripAnchorControllers;
  lockedGripChangeEmitter: Emitter<() => void>;
  internals: GripsInternals;
  currentTableCell: TableCell | null;
}

export interface GetTableCellGridPositionParams {
  table: Table;
  tableCell: TableCell;
}

export interface GetTableCellGridPositionResult {
  rowIndex: number;
  colIndex: number;
}

export interface LockGripParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  anchorControllers: GripAnchorControllers;
  lockedGripChangeEmitter: Emitter<() => void>;
  internals: GripsInternals;
  axis: TableAxis;
  currentTableCell: TableCell | null;
}

export interface GetGripTableCellsParams {
  component: BlockComponent;
  tableCell: TableCell | null;
}

export type GetGripTableCellsResult = TableCell[];

export interface HandleStructureChangeParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  anchorControllers: GripAnchorControllers;
  lockedGripChangeEmitter: Emitter<() => void>;
  internals: GripsInternals;
  tables: TableStructureChangeTables;
  currentTableCell: TableCell | null;
}

export interface HandleGripSelectParams {
  component: BlockComponent;
  lock: GripLock | null;
  axis: TableAxis;
  currentTableCell: TableCell | null;
}

export interface HandleSetLockedGripParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  anchorControllers: GripAnchorControllers;
  lockedGripChangeEmitter: Emitter<() => void>;
  internals: GripsInternals;
  lockedGrip: TableAxis | null;
  currentTableCell: TableCell | null;
}

export interface HandleGripDragStartParams {
  component: BlockComponent;
  lock: GripLock | null;
  axis: TableAxis;
  dragEvent: DragEvent;
  currentTableCell: TableCell | null;
}

export interface HandleTableGripsParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}
