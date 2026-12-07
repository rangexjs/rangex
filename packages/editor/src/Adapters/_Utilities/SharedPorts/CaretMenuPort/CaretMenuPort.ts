import { addERClass, createEmitter, createStateEmitter } from "#utilities";

import type {
  CaretMenuConfigPort,
  CaretMenuPublicPort,
  CaretMenuQuery,
  CreateCaretMenuPortParams,
  CreateCaretMenuPortResult,
  OnChangeActiveIndexCallbackFn,
  OnChangeItemCountCallbackFn,
  OnCommitCallbackFn,
  UpdateStateParams,
} from "./CaretMenuPort-types";

export const createCaretMenuPort = ({
  floatingContainer,
}: CreateCaretMenuPortParams): CreateCaretMenuPortResult => {
  const element = document.createElement("div");
  addERClass(element, "caret-menu");
  floatingContainer.append(element);

  // States
  const queryState = createStateEmitter<CaretMenuQuery>(null);
  const activeIndexState = createStateEmitter<number>(0);

  // CommandListeners
  const changeActiveIndexEmitter = createEmitter<OnChangeActiveIndexCallbackFn>();
  const changeItemCountEmitter = createEmitter<OnChangeItemCountCallbackFn>();
  const commitEmitter = createEmitter<OnCommitCallbackFn>();

  const updateState = ({ query, activeIndex }: UpdateStateParams) => {
    if (query !== undefined) {
      queryState.set(query);
    }

    if (activeIndex !== undefined) {
      activeIndexState.set(activeIndex);
    }
  };

  const configPort: CaretMenuConfigPort = {
    get element() {
      return element;
    },

    get query() {
      return queryState.get();
    },

    get activeIndex() {
      return activeIndexState.get();
    },

    updateCaretMenu(params) {
      updateState(params);
    },

    onQueryUpdate(callback) {
      return queryState.subscribe(callback);
    },

    onChangeActiveIndex(callback) {
      return changeActiveIndexEmitter.subscribe(callback);
    },

    onChangeItemCount(callback) {
      return changeItemCountEmitter.subscribe(callback);
    },

    notifyCommit() {
      commitEmitter.emit();
    },
  };

  const publicPort: CaretMenuPublicPort = {
    get element() {
      return element;
    },

    get query() {
      return queryState.get();
    },

    get activeIndex() {
      return activeIndexState.get();
    },

    onQueryUpdate(callback) {
      return queryState.subscribe(callback);
    },

    onActiveIndexUpdate(callback) {
      return activeIndexState.subscribe(callback);
    },

    changeActiveIndex(activeIndex) {
      changeActiveIndexEmitter.emit(activeIndex);
    },

    changeItemCount(itemCount) {
      changeItemCountEmitter.emit(itemCount);
    },

    onCommit(callback) {
      return commitEmitter.subscribe(callback);
    },
  };

  return { configPort, publicPort };
};
