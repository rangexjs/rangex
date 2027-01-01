import { createDerivedState, createEmitter, createReadableState } from "#utilities";

import type {
  OnChangeCellResizingCallbackFn,
  OnChangeCellTypeCallbackFn,
  OnChangeHeaderColumnCallbackFn,
  OnChangeInsertDeleteCallbackFn,
  OnChangeMergeSplitCallbackFn,
  OnChangeSectionTypeCallbackFn,
  OnChangeVerticalAlignmentCallbackFn,
  OnClearContentsCallbackFn,
  TableActionsState,
} from "../../TableAdapter-types";
import { disabledTableActions } from "./CreateTableActionsPort-default";
import type {
  CreateTableActionsPortParams,
  CreateTableActionsPortResult,
  TableActionsConfigPort,
  TableActionsPublicPort,
} from "./CreateTableActionsPort-types";

/*
 * Holds one table's actions for its handle: their states, bound together and exposed one group at a time, and their
 * commands. The states are bound by the configure phase.
 */
export const createTableActionsPort = ({
  scheduler,
}: CreateTableActionsPortParams): CreateTableActionsPortResult => {
  // States
  const actionsState = createDerivedState({ initialState: disabledTableActions, scheduler });

  const createGroupState = <Key extends keyof TableActionsState>(key: Key) => {
    const groupState = createDerivedState({
      initialState: disabledTableActions[key],
      scheduler,
    });

    groupState.bind({
      compute: (params) => {
        const actions = actionsState.get(params);

        return actions[key];
      },
      sources: [actionsState],
    });

    const readableGroupState = createReadableState({ state: groupState });

    return readableGroupState;
  };

  const sectionType = createGroupState("sectionType");
  const mergeSplit = createGroupState("mergeSplit");
  const insertDelete = createGroupState("insertDelete");
  const cellType = createGroupState("cellType");
  const headerColumn = createGroupState("headerColumn");
  const verticalAlignment = createGroupState("verticalAlignment");
  const cellResizing = createGroupState("cellResizing");
  const clearContents = createGroupState("clearContents");
  const touchCellSelection = createGroupState("touchCellSelection");

  // CommandListeners
  const changeSectionTypeEmitter = createEmitter<OnChangeSectionTypeCallbackFn>();
  const changeMergeSplitEmitter = createEmitter<OnChangeMergeSplitCallbackFn>();
  const changeInsertDeleteEmitter = createEmitter<OnChangeInsertDeleteCallbackFn>();
  const changeCellTypeEmitter = createEmitter<OnChangeCellTypeCallbackFn>();
  const changeHeaderColumnEmitter = createEmitter<OnChangeHeaderColumnCallbackFn>();
  const changeVerticalAlignmentEmitter = createEmitter<OnChangeVerticalAlignmentCallbackFn>();
  const changeCellResizingEmitter = createEmitter<OnChangeCellResizingCallbackFn>();
  const clearContentsEmitter = createEmitter<OnClearContentsCallbackFn>();

  const configPort: TableActionsConfigPort = {
    bindActions(params) {
      const unbind = actionsState.bind(params);

      return unbind;
    },

    onChangeSectionType(callback) {
      const unsubscribe = changeSectionTypeEmitter.subscribe(callback);

      return unsubscribe;
    },

    onChangeMergeSplit(callback) {
      const unsubscribe = changeMergeSplitEmitter.subscribe(callback);

      return unsubscribe;
    },

    onChangeInsertDelete(callback) {
      const unsubscribe = changeInsertDeleteEmitter.subscribe(callback);

      return unsubscribe;
    },

    onChangeCellType(callback) {
      const unsubscribe = changeCellTypeEmitter.subscribe(callback);

      return unsubscribe;
    },

    onChangeHeaderColumn(callback) {
      const unsubscribe = changeHeaderColumnEmitter.subscribe(callback);

      return unsubscribe;
    },

    onChangeVerticalAlignment(callback) {
      const unsubscribe = changeVerticalAlignmentEmitter.subscribe(callback);

      return unsubscribe;
    },

    onChangeCellResizing(callback) {
      const unsubscribe = changeCellResizingEmitter.subscribe(callback);

      return unsubscribe;
    },

    onClear(callback) {
      const unsubscribe = clearContentsEmitter.subscribe(callback);

      return unsubscribe;
    },
  };

  const publicPort: TableActionsPublicPort = {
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

    get headerColumn() {
      return headerColumn;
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

    get touchCellSelection() {
      return touchCellSelection;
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

    changeHeaderColumn(isHeader) {
      changeHeaderColumnEmitter.emit(isHeader);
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
  };

  return { configPort, publicPort };
};
