import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

import type { ElementRegistry } from "../../../_Utilities";
import type {
  ContextMenuElementOptions,
  OnContextMenuMoveCallbackFn,
} from "../../TableAdapter-types";

export interface TableContextMenuConfigPort {
  getContextMenuOptions(): Required<ContextMenuElementOptions>;

  bindContextMenuOpen(params: BindDerivedStateParams<boolean>): () => void;

  notifyContextMenuMove(): void;

  createContextMenuElement(): HTMLDivElement;
  removeContextMenuElement(): void;
}

export interface TableContextMenuPublicPort {
  readonly contextMenuOpen: ReadableState<boolean>;

  onContextMenuMove(callback: OnContextMenuMoveCallbackFn): () => void;
}

export interface TableContextMenuPort {
  configPort: TableContextMenuConfigPort;
  publicPort: TableContextMenuPublicPort;
}

export interface TableContextMenuPortInternals {
  contextMenuElement: HTMLDivElement | null;
}

export interface CreateTableContextMenuPortParams<Context> {
  scheduler: Scheduler;
  contextMenuRegistry: ElementRegistry<Context, ContextMenuElementOptions>;
  defaultOptions: Required<ContextMenuElementOptions>;
  getContext: () => Context;
}

export interface CreateTableContextMenuPortResult extends TableContextMenuPort {}
