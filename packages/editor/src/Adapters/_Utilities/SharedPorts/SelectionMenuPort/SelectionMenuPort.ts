import { createDerivedState, createEmitter, createReadableState } from "#utilities";

import type {
  CreateSelectionMenuPortParams,
  CreateSelectionMenuPortResult,
  OnAddExemptNodeCallbackFn,
  OnHideCallbackFn,
  OnRemoveExemptNodeCallbackFn,
  OnShowCallbackFn,
  SelectionMenuConfigPort,
  SelectionMenuPortInternals,
  SelectionMenuPublicPort,
} from "./SelectionMenuPort-types";

/*
 * Holds an Adapter's selection menu: its element, its open state, the commands that show and hide it and change its
 * exempt nodes, and its options, each one the default when not set.
 */
export const createSelectionMenuPort = ({
  floatingContainer,
  scheduler,
  defaultOptions,
}: CreateSelectionMenuPortParams): CreateSelectionMenuPortResult => {
  const element = document.createElement("div");
  floatingContainer.append(element);

  const internals: SelectionMenuPortInternals = {
    options: null,
  };

  // States
  const openState = createDerivedState({ initialState: false, scheduler });

  const open = createReadableState({ state: openState });

  // CommandListeners
  const showEmitter = createEmitter<OnShowCallbackFn>();
  const hideEmitter = createEmitter<OnHideCallbackFn>();
  const addExemptNodeEmitter = createEmitter<OnAddExemptNodeCallbackFn>();
  const removeExemptNodeEmitter = createEmitter<OnRemoveExemptNodeCallbackFn>();

  const configPort: SelectionMenuConfigPort = {
    get element() {
      return element;
    },

    bindOpen(params) {
      const unbind = openState.bind(params);

      return unbind;
    },

    onShow(callback) {
      return showEmitter.subscribe(callback);
    },

    onHide(callback) {
      return hideEmitter.subscribe(callback);
    },

    onAddExemptNode(callback) {
      return addExemptNodeEmitter.subscribe(callback);
    },

    onRemoveExemptNode(callback) {
      return removeExemptNodeEmitter.subscribe(callback);
    },

    getSelectionMenuOptions() {
      const { options } = internals;

      const resolvedOptions = {
        caretGap: options?.caretGap ?? defaultOptions.caretGap,
        rangeGap: options?.rangeGap ?? defaultOptions.rangeGap,
      };

      return resolvedOptions;
    },
  };

  const publicPort: SelectionMenuPublicPort = {
    get element() {
      return element;
    },

    get open() {
      return open;
    },

    show() {
      showEmitter.emit();
    },

    hide() {
      hideEmitter.emit();
    },

    addExemptNode(node) {
      addExemptNodeEmitter.emit(node);
    },

    removeExemptNode(node) {
      removeExemptNodeEmitter.emit(node);
    },

    setOptions(options) {
      internals.options = options;
    },
  };

  return { configPort, publicPort };
};
