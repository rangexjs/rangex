import { createDerivedState, createEmitter, createReadableState } from "#utilities";

import type {
  OnChangeCellResizingCallbackFn,
  OnChangeCellTypeCallbackFn,
  OnChangeInsertDeleteCallbackFn,
  OnChangeMergeSplitCallbackFn,
  OnChangeSectionTypeCallbackFn,
  OnChangeVerticalAlignmentCallbackFn,
  OnClearContentsCallbackFn,
  OnContextMenuMoveCallbackFn,
  TableContextMenuButtonsState,
} from "../../TableAdapter-types";
import { disabledTableContextMenuButtons } from "./CreateTableContextMenuPort-default";
import type {
  CreateTableContextMenuPortParams,
  CreateTableContextMenuPortResult,
  TableContextMenuConfigPort,
  TableContextMenuPortInternals,
  TableContextMenuPublicPort,
} from "./CreateTableContextMenuPort-types";

/*
 * Holds one table's context menu for its handle: its button states, bound together and exposed one group at a time,
 * its commands, its element, created in the registry with the handle's public side as context, and the event of the
 * open menu moving to another TableCell. The states and the open state are bound by the configure phase.
 */
export const createTableContextMenuPort = <Context>({
  scheduler,
  contextMenuRegistry,
  defaultOptions,
  getContext,
}: CreateTableContextMenuPortParams<Context>): CreateTableContextMenuPortResult => {
  const internals: TableContextMenuPortInternals = {
    contextMenuElement: null,
  };

  // States
  const buttonsState = createDerivedState({
    initialState: disabledTableContextMenuButtons,
    scheduler,
  });
  const contextMenuOpenState = createDerivedState({ initialState: false, scheduler });

  const createGroupState = <Key extends keyof TableContextMenuButtonsState>(key: Key) => {
    const groupState = createDerivedState({
      initialState: disabledTableContextMenuButtons[key],
      scheduler,
    });

    groupState.bind({
      compute: () => {
        const buttons = buttonsState.get();

        return buttons[key];
      },
      sources: [buttonsState],
    });

    const readableGroupState = createReadableState({ state: groupState });

    return readableGroupState;
  };

  const contextMenuOpen = createReadableState({ state: contextMenuOpenState });
  const sectionType = createGroupState("sectionType");
  const mergeSplit = createGroupState("mergeSplit");
  const insertDelete = createGroupState("insertDelete");
  const cellType = createGroupState("cellType");
  const verticalAlignment = createGroupState("verticalAlignment");
  const cellResizing = createGroupState("cellResizing");
  const clearContents = createGroupState("clearContents");

  // CommandListeners
  const changeSectionTypeEmitter = createEmitter<OnChangeSectionTypeCallbackFn>();
  const changeMergeSplitEmitter = createEmitter<OnChangeMergeSplitCallbackFn>();
  const changeInsertDeleteEmitter = createEmitter<OnChangeInsertDeleteCallbackFn>();
  const changeCellTypeEmitter = createEmitter<OnChangeCellTypeCallbackFn>();
  const changeVerticalAlignmentEmitter = createEmitter<OnChangeVerticalAlignmentCallbackFn>();
  const changeCellResizingEmitter = createEmitter<OnChangeCellResizingCallbackFn>();
  const clearContentsEmitter = createEmitter<OnClearContentsCallbackFn>();

  // Events
  const contextMenuMoveEmitter = createEmitter<OnContextMenuMoveCallbackFn>();

  const configPort: TableContextMenuConfigPort = {
    getContextMenuOptions() {
      const options = contextMenuRegistry.options;
      const contextMenuOptions = {
        getAnchorStyle: options?.getAnchorStyle ?? defaultOptions.getAnchorStyle,
      };

      return contextMenuOptions;
    },

    bindContextMenuButtons(params) {
      const unbind = buttonsState.bind(params);

      return unbind;
    },

    bindContextMenuOpen(params) {
      const unbind = contextMenuOpenState.bind(params);

      return unbind;
    },

    onChangeSectionType(callback) {
      return changeSectionTypeEmitter.subscribe(callback);
    },

    onChangeMergeSplit(callback) {
      return changeMergeSplitEmitter.subscribe(callback);
    },

    onChangeInsertDelete(callback) {
      return changeInsertDeleteEmitter.subscribe(callback);
    },

    onChangeCellType(callback) {
      return changeCellTypeEmitter.subscribe(callback);
    },

    onChangeVerticalAlignment(callback) {
      return changeVerticalAlignmentEmitter.subscribe(callback);
    },

    onChangeCellResizing(callback) {
      return changeCellResizingEmitter.subscribe(callback);
    },

    onClear(callback) {
      return clearContentsEmitter.subscribe(callback);
    },

    notifyContextMenuMove() {
      contextMenuMoveEmitter.emit();
    },

    createContextMenuElement() {
      if (internals.contextMenuElement) {
        throw new Error("ContextMenu element was already created.");
      }

      const context = getContext();

      const element = contextMenuRegistry.create(context);

      internals.contextMenuElement = element;

      return element;
    },

    removeContextMenuElement() {
      if (!internals.contextMenuElement) {
        throw new Error("ContextMenu element wasn't created.");
      }

      contextMenuRegistry.remove(internals.contextMenuElement);

      internals.contextMenuElement = null;
    },
  };

  const publicPort: TableContextMenuPublicPort = {
    get contextMenuOpen() {
      return contextMenuOpen;
    },

    get sectionType() {
      return sectionType;
    },

    get mergeSplit() {
      return mergeSplit;
    },

    get insertDelete() {
      return insertDelete;
    },

    get cellType() {
      return cellType;
    },

    get verticalAlignment() {
      return verticalAlignment;
    },

    get cellResizing() {
      return cellResizing;
    },

    get clearContents() {
      return clearContents;
    },

    changeSectionType(action) {
      changeSectionTypeEmitter.emit(action);
    },

    changeMergeSplit(action) {
      changeMergeSplitEmitter.emit(action);
    },

    changeInsertDelete(action) {
      changeInsertDeleteEmitter.emit(action);
    },

    changeCellType(action) {
      changeCellTypeEmitter.emit(action);
    },

    changeVerticalAlignment(action) {
      changeVerticalAlignmentEmitter.emit(action);
    },

    changeCellResizing(action) {
      changeCellResizingEmitter.emit(action);
    },

    clear() {
      clearContentsEmitter.emit();
    },

    onContextMenuMove(callback) {
      const unsubscribe = contextMenuMoveEmitter.subscribe(callback);

      return unsubscribe;
    },
  };

  return { configPort, publicPort };
};
