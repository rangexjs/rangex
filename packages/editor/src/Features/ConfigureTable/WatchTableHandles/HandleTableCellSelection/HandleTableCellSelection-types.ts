import type { BlockComponent, EditorAPI, TableCell } from "@rangex/core";

import type { TableConfigHandle } from "#adapters/Table";
import type { EditorStore } from "#editor-store";
import type { AnchoredOverlayController } from "#engine-links";
import type { Emitter } from "#utilities";

export interface CellSelectionMode {
  // The one it started from
  currentTableCell: TableCell;
  controllers: AnchoredOverlayController<HTMLDivElement>[];
  tableTapsCleanup: () => void;
}

export interface CellSelectionInternals {
  // Set while the mode is active
  mode: CellSelectionMode | null;
}

export interface ShowCellSelectOverlayParams {
  configHandle: TableConfigHandle;
  currentTableCell: TableCell;
  tableCell: TableCell;
}

export interface EndCellSelectionParams {
  configHandle: TableConfigHandle;
  internals: CellSelectionInternals;
  activeChangeEmitter: Emitter<() => void>;
}

export interface SelectToTableCellParams extends EndCellSelectionParams {
  component: BlockComponent;
  editorAPI: EditorAPI;
  tableCell: TableCell;
}

export interface StartCellSelectionParams extends EndCellSelectionParams {
  component: BlockComponent;
  editorAPI: EditorAPI;
}

export interface HandleTableTapsParams extends EndCellSelectionParams {
  component: BlockComponent;
  editorAPI: EditorAPI;
}

export interface HandleTableCellSelectionParams {
  configHandle: TableConfigHandle;
  component: BlockComponent;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
}
