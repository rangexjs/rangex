export type CaretMenuQuery = string | null;

export interface CaretMenuState {
  query: CaretMenuQuery;
  activeIndex: number;
}

export type OnQueryUpdateCallbackFn = (value: CaretMenuQuery) => void;
export type OnActiveIndexUpdateCallbackFn = (activeIndex: number) => void;

export type OnChangeActiveIndexCallbackFn = (activeIndex: number) => void;
export type OnChangeItemCountCallbackFn = (itemCount: number) => void;
export type OnCommitCallbackFn = () => void;

export interface UpdateStateParams extends Partial<CaretMenuState> {}

export interface CaretMenuConfigPort {
  readonly element: HTMLDivElement;
  readonly query: CaretMenuQuery;
  readonly activeIndex: number;

  updateCaretMenu(params: UpdateStateParams): void;

  onQueryUpdate(callback: OnQueryUpdateCallbackFn): () => void;

  onChangeActiveIndex(callback: OnChangeActiveIndexCallbackFn): () => void;
  onChangeItemCount(callback: OnChangeItemCountCallbackFn): () => void;

  notifyCommit(): void;
}

export interface CaretMenuPublicPort {
  readonly element: HTMLDivElement;
  readonly query: CaretMenuQuery;
  readonly activeIndex: number;

  onQueryUpdate(callback: OnQueryUpdateCallbackFn): () => void;
  onActiveIndexUpdate(callback: OnActiveIndexUpdateCallbackFn): () => void;

  changeActiveIndex(activeIndex: number): void;
  changeItemCount(itemCount: number): void;

  onCommit(callback: OnCommitCallbackFn): () => void;
}

export interface CaretMenuPort {
  configPort: CaretMenuConfigPort;
  publicPort: CaretMenuPublicPort;
}

export interface CreateCaretMenuPortParams {
  floatingContainer: HTMLDivElement;
}

export interface CreateCaretMenuPortResult extends CaretMenuPort {}
