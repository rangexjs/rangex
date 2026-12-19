import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

export type OnShowCallbackFn = () => void;
export type OnHideCallbackFn = () => void;
export type OnAddExemptNodeCallbackFn = (node: HTMLElement) => void;
export type OnRemoveExemptNodeCallbackFn = (node: HTMLElement) => void;

export interface SelectionMenuOptions {
  caretGap?: number;
  rangeGap?: number;
}

export interface SelectionMenuConfigPort {
  readonly element: HTMLDivElement;

  bindOpen(params: BindDerivedStateParams<boolean>): () => void;

  onShow(callback: OnShowCallbackFn): () => void;
  onHide(callback: OnHideCallbackFn): () => void;
  onAddExemptNode(callback: OnAddExemptNodeCallbackFn): () => void;
  onRemoveExemptNode(callback: OnRemoveExemptNodeCallbackFn): () => void;

  getSelectionMenuOptions(): Required<SelectionMenuOptions>;
}

export interface SelectionMenuPublicPort {
  readonly element: HTMLDivElement;
  readonly open: ReadableState<boolean>;

  show(): void;
  hide(): void;
  addExemptNode(node: HTMLElement): void;
  removeExemptNode(node: HTMLElement): void;
  setOptions(options: SelectionMenuOptions): void;
}

export interface SelectionMenuPort {
  configPort: SelectionMenuConfigPort;
  publicPort: SelectionMenuPublicPort;
}

export interface SelectionMenuPortInternals {
  options: SelectionMenuOptions | null;
}

export interface CreateSelectionMenuPortParams {
  floatingContainer: HTMLDivElement;
  scheduler: Scheduler;
  defaultOptions: Required<SelectionMenuOptions>;
}

export interface CreateSelectionMenuPortResult extends SelectionMenuPort {}
