import { createDerivedState, createEmitter, createReadableState } from "#utilities";

import type {
  CreateSelectionMenuPortParams,
  CreateSelectionMenuPortResult,
  OnAddExemptNodeCallbackFn,
  OnHideCallbackFn,
  OnRemoveExemptNodeCallbackFn,
  OnShowCallbackFn,
  SelectionMenuConfigPort,
  SelectionMenuPublicPort,
} from "./SelectionMenuPort-types";

export const createSelectionMenuPort = ({
  floatingContainer,
  scheduler,
}: CreateSelectionMenuPortParams): CreateSelectionMenuPortResult => {
  const element = document.createElement("div");
  floatingContainer.append(element);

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
  };

  return { configPort, publicPort };
};
