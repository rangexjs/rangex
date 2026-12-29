import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type { CreateAdapterParams } from "../_Utilities";

export interface FindReplacePattern {
  source: string;
  flags: string;
}

export interface FindReplaceSearchResult {
  segmentText: string;
  matchStart: number;
  matchEnd: number;
}

export interface FindReplaceCriteria {
  pattern: FindReplacePattern;
  includeNonEditableContent: boolean;
}

export interface NavigateToIndexParams {
  index: number;
}

export interface ReplaceParams {
  replaceText: string;
}

export type OnOpenCallbackFn = (criteria: FindReplaceCriteria) => void;
export type OnCloseCallbackFn = () => void;
export type OnSearchCallbackFn = (criteria: FindReplaceCriteria) => void;
export type OnStepBackCallbackFn = () => void;
export type OnStepForwardCallbackFn = () => void;
export type OnNavigateToIndexCallbackFn = (params: NavigateToIndexParams) => void;
export type OnSelectCurrentMatchCallbackFn = () => void;
export type OnReplaceCallbackFn = (params: ReplaceParams) => void;
export type OnReplaceAllCallbackFn = (params: ReplaceParams) => void;

export interface FindReplaceConfigPortProps {
  bindCurrentIndex(params: BindDerivedStateParams<number>): () => void;
  bindResults(params: BindDerivedStateParams<FindReplaceSearchResult[]>): () => void;

  onOpen(callback: OnOpenCallbackFn): () => void;
  onClose(callback: OnCloseCallbackFn): () => void;
  onSearch(callback: OnSearchCallbackFn): () => void;
  onStepBack(callback: OnStepBackCallbackFn): () => void;
  onStepForward(callback: OnStepForwardCallbackFn): () => void;
  onNavigateToIndex(callback: OnNavigateToIndexCallbackFn): () => void;
  onSelectCurrentMatch(callback: OnSelectCurrentMatchCallbackFn): () => void;
  onReplace(callback: OnReplaceCallbackFn): () => void;
  onReplaceAll(callback: OnReplaceAllCallbackFn): () => void;
}

export interface FindReplaceConfigPort extends FindReplaceConfigPortProps {}

export interface FindReplacePublicPortProps {
  readonly currentIndex: ReadableState<number>;
  readonly results: ReadableState<FindReplaceSearchResult[]>;

  open(criteria: FindReplaceCriteria): void;
  close(): void;
  search(criteria: FindReplaceCriteria): void;
  stepBack(): void;
  stepForward(): void;
  navigateToIndex(params: NavigateToIndexParams): void;
  selectCurrentMatch(): void;
  replace(params: ReplaceParams): void;
  replaceAll(params: ReplaceParams): void;
}

export interface FindReplacePublicPort extends FindReplacePublicPortProps {}

export interface FindReplaceAdapter {
  configPort: FindReplaceConfigPort;
  publicPort: FindReplacePublicPort;
}

export interface FindReplaceSettings {}

export interface CreateFindReplaceAdapterParams extends CreateAdapterParams<FindReplaceSettings> {}

export interface CreateFindReplaceAdapterResult extends FindReplaceAdapter {}
