import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

import type { ElementRegistry } from "../../../_Utilities";
import type {
  CellSelectElementContext,
  CellSelectElementOptions,
  CreateCellSelectElementParams,
  OnStartCellSelectionCallbackFn,
} from "../../TableAdapter-types";

export interface TableCellSelectionConfigPort {
  getCellSelectOptions(): Required<CellSelectElementOptions>;

  bindCellSelectionActive(params: BindDerivedStateParams<boolean>): () => void;

  onStartCellSelection(callback: OnStartCellSelectionCallbackFn): () => void;

  createCellSelectElement(params: CreateCellSelectElementParams): HTMLDivElement;
  removeCellSelectElement(element: HTMLDivElement): void;
}

export interface TableCellSelectionPublicPort {
  readonly cellSelectionActive: ReadableState<boolean>;

  startCellSelection(): void;
}

export interface TableCellSelectionPort {
  configPort: TableCellSelectionConfigPort;
  publicPort: TableCellSelectionPublicPort;
}

export interface CreateTableCellSelectionPortParams {
  scheduler: Scheduler;
  cellSelectRegistry: ElementRegistry<CellSelectElementContext, CellSelectElementOptions>;
  defaultOptions: Required<CellSelectElementOptions>;
  getContext: (params: CreateCellSelectElementParams) => CellSelectElementContext;
}

export interface CreateTableCellSelectionPortResult extends TableCellSelectionPort {}
