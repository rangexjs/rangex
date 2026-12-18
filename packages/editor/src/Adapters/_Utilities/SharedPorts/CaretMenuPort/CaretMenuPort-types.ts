import type { BindDerivedStateParams, ReadableState, Scheduler, WritableState } from "#utilities";

export type CaretMenuQuery = string | null;

export type OnSetActiveIndexCallbackFn = (activeIndex: number) => void;
export type OnSetItemCountCallbackFn = (itemCount: number) => void;
export type OnCommitCallbackFn = () => void;

export interface CaretMenuConfigPort {
  readonly element: HTMLDivElement;
  readonly query: ReadableState<CaretMenuQuery>;

  bindOpen(params: BindDerivedStateParams<boolean>): () => void;
  bindQuery(params: BindDerivedStateParams<CaretMenuQuery>): () => void;
  bindActiveIndex(params: BindDerivedStateParams<number>): () => void;
  bindItemCount(params: BindDerivedStateParams<number>): () => void;

  onSetActiveIndex(callback: OnSetActiveIndexCallbackFn): () => void;
  onSetItemCount(callback: OnSetItemCountCallbackFn): () => void;

  notifyCommit(): void;
}

export interface CaretMenuPublicPort {
  readonly element: HTMLDivElement;
  readonly open: ReadableState<boolean>;
  readonly query: ReadableState<CaretMenuQuery>;
  readonly activeIndex: WritableState<number>;
  readonly itemCount: WritableState<number>;

  onCommit(callback: OnCommitCallbackFn): () => void;
}

export interface CaretMenuPort {
  configPort: CaretMenuConfigPort;
  publicPort: CaretMenuPublicPort;
}

export interface CreateCaretMenuPortParams {
  floatingContainer: HTMLDivElement;
  scheduler: Scheduler;
}

export interface CreateCaretMenuPortResult extends CaretMenuPort {}
