import {
  addERClass,
  createDerivedState,
  createEmitter,
  createReadableState,
  createWritableState,
} from "#utilities";

import type {
  CaretMenuConfigPort,
  CaretMenuPortInternals,
  CaretMenuPublicPort,
  CaretMenuQuery,
  CreateCaretMenuPortParams,
  CreateCaretMenuPortResult,
  OnCommitCallbackFn,
  OnSetActiveIndexCallbackFn,
  OnSetItemCountCallbackFn,
} from "./CaretMenuPort-types";

/*
 * Holds an Adapter's caret menu: its element, appended to the floating container, its states and its options, each
 * one the default when not set. The states are bound by the configure phase (see handleCaretMenuAppearance and
 * handleCaretMenuNavigation).
 */
export const createCaretMenuPort = ({
  floatingContainer,
  scheduler,
  defaultOptions,
}: CreateCaretMenuPortParams): CreateCaretMenuPortResult => {
  const element = document.createElement("div");
  addERClass(element, "caret-menu");
  floatingContainer.append(element);

  const internals: CaretMenuPortInternals = {
    options: null,
  };

  // States
  const openState = createDerivedState({ initialState: false, scheduler });
  const queryState = createDerivedState<CaretMenuQuery>({ initialState: null, scheduler });
  const activeIndexState = createDerivedState({ initialState: 0, scheduler });
  const itemCountState = createDerivedState({ initialState: 0, scheduler });

  // CommandListeners
  const setActiveIndexEmitter = createEmitter<OnSetActiveIndexCallbackFn>();
  const setItemCountEmitter = createEmitter<OnSetItemCountCallbackFn>();
  const commitEmitter = createEmitter<OnCommitCallbackFn>();

  const open = createReadableState({ state: openState });
  const query = createReadableState({ state: queryState });
  const activeIndex = createWritableState({
    state: activeIndexState,
    set: (value) => {
      setActiveIndexEmitter.emit(value);
    },
  });
  const itemCount = createWritableState({
    state: itemCountState,
    set: (value) => {
      setItemCountEmitter.emit(value);
    },
  });

  const configPort: CaretMenuConfigPort = {
    get element() {
      return element;
    },

    get query() {
      return query;
    },

    bindOpen(params) {
      const unbind = openState.bind(params);

      return unbind;
    },

    bindQuery(params) {
      const unbind = queryState.bind(params);

      return unbind;
    },

    bindActiveIndex(params) {
      const unbind = activeIndexState.bind(params);

      return unbind;
    },

    bindItemCount(params) {
      const unbind = itemCountState.bind(params);

      return unbind;
    },

    onSetActiveIndex(callback) {
      return setActiveIndexEmitter.subscribe(callback);
    },

    onSetItemCount(callback) {
      return setItemCountEmitter.subscribe(callback);
    },

    notifyCommit() {
      commitEmitter.emit();
    },

    getCaretMenuOptions() {
      const { options } = internals;

      const resolvedOptions = {
        gap: options?.gap ?? defaultOptions.gap,
      };

      return resolvedOptions;
    },
  };

  const publicPort: CaretMenuPublicPort = {
    get element() {
      return element;
    },

    get open() {
      return open;
    },

    get query() {
      return query;
    },

    get activeIndex() {
      return activeIndex;
    },

    get itemCount() {
      return itemCount;
    },

    onCommit(callback) {
      return commitEmitter.subscribe(callback);
    },

    setOptions(options) {
      internals.options = options;
    },
  };

  return { configPort, publicPort };
};
