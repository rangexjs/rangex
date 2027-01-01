import {
  createDerivedState,
  createEmitter,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import type {
  CreateFindReplaceAdapterParams,
  CreateFindReplaceAdapterResult,
  FindReplaceConfigPort,
  FindReplaceConfigPortProps,
  FindReplacePublicPort,
  FindReplacePublicPortProps,
  FindReplaceSearchResult,
  OnCloseCallbackFn,
  OnNavigateToIndexCallbackFn,
  OnOpenCallbackFn,
  OnReplaceAllCallbackFn,
  OnReplaceCallbackFn,
  OnSearchCallbackFn,
  OnSelectCurrentMatchCallbackFn,
  OnStepBackCallbackFn,
  OnStepForwardCallbackFn,
} from "./FindReplaceAdapter-types";

export const createFindReplaceAdapter = (
  ...params: CreateFindReplaceAdapterParams
): CreateFindReplaceAdapterResult => {
  const [_settings, { scheduler }] = params;

  // States
  const currentIndexState = createDerivedState({ initialState: 0, scheduler });
  const resultsState = createDerivedState<FindReplaceSearchResult[]>({
    initialState: [],
    scheduler,
  });

  const currentIndex = createReadableState({ state: currentIndexState });
  const results = createReadableState({ state: resultsState });

  // CommandListeners
  const openEmitter = createEmitter<OnOpenCallbackFn>();
  const closeEmitter = createEmitter<OnCloseCallbackFn>();
  const searchEmitter = createEmitter<OnSearchCallbackFn>();
  const stepBackEmitter = createEmitter<OnStepBackCallbackFn>();
  const stepForwardEmitter = createEmitter<OnStepForwardCallbackFn>();
  const navigateToIndexEmitter = createEmitter<OnNavigateToIndexCallbackFn>();
  const selectCurrentMatchEmitter = createEmitter<OnSelectCurrentMatchCallbackFn>();
  const replaceEmitter = createEmitter<OnReplaceCallbackFn>();
  const replaceAllEmitter = createEmitter<OnReplaceAllCallbackFn>();

  const configPort: FindReplaceConfigPort = extendObjectProperties({}, {
    bindCurrentIndex(params) {
      const unbind = currentIndexState.bind(params);

      return unbind;
    },

    bindResults(params) {
      const unbind = resultsState.bind(params);

      return unbind;
    },

    onOpen(callback) {
      return openEmitter.subscribe(callback);
    },

    onClose(callback) {
      return closeEmitter.subscribe(callback);
    },

    onSearch(callback) {
      return searchEmitter.subscribe(callback);
    },

    onStepBack(callback) {
      return stepBackEmitter.subscribe(callback);
    },

    onStepForward(callback) {
      return stepForwardEmitter.subscribe(callback);
    },

    onNavigateToIndex(callback) {
      return navigateToIndexEmitter.subscribe(callback);
    },

    onSelectCurrentMatch(callback) {
      return selectCurrentMatchEmitter.subscribe(callback);
    },

    onReplace(callback) {
      return replaceEmitter.subscribe(callback);
    },

    onReplaceAll(callback) {
      return replaceAllEmitter.subscribe(callback);
    },
  } satisfies FindReplaceConfigPortProps);

  const publicPort: FindReplacePublicPort = extendObjectProperties({}, {
    get currentIndex() {
      return currentIndex;
    },

    get results() {
      return results;
    },

    open(criteria) {
      openEmitter.emit(criteria);
    },

    close() {
      closeEmitter.emit();
    },

    search(criteria) {
      searchEmitter.emit(criteria);
    },

    stepBack() {
      stepBackEmitter.emit();
    },

    stepForward() {
      stepForwardEmitter.emit();
    },

    navigateToIndex(params) {
      navigateToIndexEmitter.emit(params);
    },

    selectCurrentMatch() {
      selectCurrentMatchEmitter.emit();
    },

    replace(params) {
      replaceEmitter.emit(params);
    },

    replaceAll(params) {
      replaceAllEmitter.emit(params);
    },
  } satisfies FindReplacePublicPortProps);

  return { configPort, publicPort };
};
