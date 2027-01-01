import type { BlockComponent, EditorAPI, TableCell } from "@rangex/core";

import type { TableConfigHandle } from "#adapters/Table";
import type { EditorStore } from "#editor-store";
import type { AnchoredOverlayController } from "#engine-links";
import type { Emitter } from "#utilities";

export interface TouchCellSelectionMode {
  // The one it started from
  currentTableCell: TableCell;
  controllers: AnchoredOverlayController<HTMLDivElement>[];
  tableTapsCleanup: () => void;
}

export interface TouchCellSelectionInternals {
  // Set while the mode is active
  mode: TouchCellSelectionMode | null;
}

export interface ShowTouchCellSelectOverlayParams {
  configHandle: TableConfigHandle;
  currentTableCell: TableCell;
  tableCell: TableCell;
}

export interface EndTouchCellSelectionParams {
  configHandle: TableConfigHandle;
  editorAPI: EditorAPI;
  internals: TouchCellSelectionInternals;
  activeChangeEmitter: Emitter<() => void>;
}

export interface SelectToTableCellParams extends EndTouchCellSelectionParams {
  component: BlockComponent;
  tableCell: TableCell;
}

export interface StartTouchCellSelectionParams extends EndTouchCellSelectionParams {
  component: BlockComponent;
}

export interface HandleTableTapsParams extends EndTouchCellSelectionParams {
  component: BlockComponent;
}

export interface HandleTableTouchCellSelectionParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}
