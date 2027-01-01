import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

import type { ElementRegistry } from "../../../_Utilities";
import type {
  CreateTouchCellSelectElementParams,
  OnStartTouchCellSelectionCallbackFn,
  TouchCellSelectElementContext,
  TouchCellSelectElementOptions,
} from "../../TableAdapter-types";

export interface TableTouchCellSelectionConfigPort {
  getTouchCellSelectOptions(): Required<TouchCellSelectElementOptions>;

  bindTouchCellSelectionActive(params: BindDerivedStateParams<boolean>): () => void;

  onStartTouchCellSelection(callback: OnStartTouchCellSelectionCallbackFn): () => void;

  createTouchCellSelectElement(params: CreateTouchCellSelectElementParams): HTMLDivElement;
  removeTouchCellSelectElement(element: HTMLDivElement): void;
}

export interface TableTouchCellSelectionPublicPort {
  readonly touchCellSelectionActive: ReadableState<boolean>;

  startTouchCellSelection(): void;
}

export interface TableTouchCellSelectionPort {
  configPort: TableTouchCellSelectionConfigPort;
  publicPort: TableTouchCellSelectionPublicPort;
}

export interface CreateTableTouchCellSelectionPortParams {
  scheduler: Scheduler;
  touchCellSelectRegistry: ElementRegistry<
    TouchCellSelectElementContext,
    TouchCellSelectElementOptions
  >;
  defaultOptions: Required<TouchCellSelectElementOptions>;
  getContext: (params: CreateTouchCellSelectElementParams) => TouchCellSelectElementContext;
}

export interface CreateTableTouchCellSelectionPortResult extends TableTouchCellSelectionPort {}
