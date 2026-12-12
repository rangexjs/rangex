import type { BlockComponent, TableWidthMode } from "@rangex/core";

import { componentsName } from "#constants";
import { createEmitter, createStateEmitter, extendObjectProperties } from "#utilities";

import {
  createCurrentComponentPort,
  createQuickActionsPort,
  createUnwrapPort,
} from "../_Utilities";
import type {
  CreateTableAdapterParams,
  CreateTableAdapterResult,
  OnChangeCellResizingCallbackFn,
  OnChangeCellTypeCallbackFn,
  OnChangeInsertDeleteCallbackFn,
  OnChangeMergeSplitCallbackFn,
  OnChangeSectionTypeCallbackFn,
  OnChangeVerticalAlignmentCallbackFn,
  OnChangeWidthModeCallbackFn,
  OnClearContentsCallbackFn,
  OnContextMenuToggleCallbackFn,
  OnGripDragStartCallbackFn,
  OnGripsToggleCallbackFn,
  OnInsertCallbackFn,
  TableCellResizingState,
  TableCellTypeState,
  TableClearContentsState,
  TableConfigPort,
  TableConfigPortProps,
  TableInsertDeleteState,
  TableInternals,
  TableMergeSplitState,
  TablePublicPort,
  TablePublicPortProps,
  TableSectionTypeState,
  TableVerticalAlignmentState,
  UpdateStateParams,
} from "./TableAdapter-types";

// TODO: the table's quick actions and widthMode are temporarily disabled; fix comes later.
export const createTableAdapter = (
  ...params: CreateTableAdapterParams
): CreateTableAdapterResult => {
  const [_settings, { adapterBus, componentsStore, floatingContainer }] = params;

  adapterBus.registerAdapter("table");

  const { limits: tableLimits } = componentsStore.get(componentsName.table);

  const contextMenuEl = document.createElement("div");
  const rowEdgeHandleEl = document.createElement("div");
  const colEdgeHandleEl = document.createElement("div");
  const rowGripEl = document.createElement("div");
  const colGripEl = document.createElement("div");
  floatingContainer.append(contextMenuEl, rowEdgeHandleEl, colEdgeHandleEl, rowGripEl, colGripEl);

  const internals: TableInternals = {
    // Rest
    contextMenuOpen: false,
    gripsOpen: false,
  };

  // States
  const canInsertState = createStateEmitter<boolean>(false);
  const sectionTypeState = createStateEmitter<TableSectionTypeState>({
    header: { disabled: true },
    body: { disabled: true },
    footer: { disabled: true },
  });
  const mergeSplitState = createStateEmitter<TableMergeSplitState>({
    mergeSelected: { disabled: true },
    mergeUp: { disabled: true },
    mergeDown: { disabled: true },
    mergeLeft: { disabled: true },
    mergeRight: { disabled: true },
    splitHorizontally: { disabled: true },
    splitVertically: { disabled: true },
    splitFully: { disabled: true },
  });
  const insertDeleteState = createStateEmitter<TableInsertDeleteState>({
    insertRowAbove: { disabled: true },
    insertRowBelow: { disabled: true },
    insertColumnLeft: { disabled: true },
    insertColumnRight: { disabled: true },
    deleteRow: { disabled: true },
    deleteColumn: { disabled: true },
  });
  const cellTypeState = createStateEmitter<TableCellTypeState>({
    header: { disabled: true },
    data: { disabled: true },
  });
  const verticalAlignmentState = createStateEmitter<TableVerticalAlignmentState>({
    start: { disabled: true },
    center: { disabled: true },
    end: { disabled: true },
  });
  const cellResizingState = createStateEmitter<TableCellResizingState>({
    equalizeColumns: { disabled: true },
    minimizeRows: { disabled: true },
  });
  const clearContentsState = createStateEmitter<TableClearContentsState>({
    disabled: true,
  });
  const widthModeState = createStateEmitter<TableWidthMode>("full");

  // CommandListeners
  const insertEmitter = createEmitter<OnInsertCallbackFn>();
  const changeSectionTypeEmitter = createEmitter<OnChangeSectionTypeCallbackFn>();
  const changeMergeSplitEmitter = createEmitter<OnChangeMergeSplitCallbackFn>();
  const changeInsertDeleteEmitter = createEmitter<OnChangeInsertDeleteCallbackFn>();
  const changeCellTypeEmitter = createEmitter<OnChangeCellTypeCallbackFn>();
  const changeVerticalAlignmentEmitter = createEmitter<OnChangeVerticalAlignmentCallbackFn>();
  const changeCellResizingEmitter = createEmitter<OnChangeCellResizingCallbackFn>();
  const clearContentsEmitter = createEmitter<OnClearContentsCallbackFn>();
  const contextMenuToggleEmitter = createEmitter<OnContextMenuToggleCallbackFn>();
  const gripsToggleEmitter = createEmitter<OnGripsToggleCallbackFn>();
  const changeWidthModeEmitter = createEmitter<OnChangeWidthModeCallbackFn>();
  const gripDragStartEmitter = createEmitter<OnGripDragStartCallbackFn>();

  const unwrapPort = createUnwrapPort();
  const currentComponentPort = createCurrentComponentPort<BlockComponent>();
  const quickActionsPort = createQuickActionsPort({ floatingContainer });

  const updateState = ({
    canInsert,
    contextMenuOpen,
    gripsOpen,
    sectionType,
    mergeSplit,
    insertDelete,
    cellType,
    verticalAlignment,
    cellResizing,
    clearContents,
    widthMode,
  }: UpdateStateParams) => {
    if (canInsert !== undefined) {
      canInsertState.set(canInsert);
    }

    if (sectionType !== undefined) {
      sectionTypeState.set(sectionType);
    }

    if (mergeSplit !== undefined) {
      mergeSplitState.set(mergeSplit);
    }

    if (insertDelete !== undefined) {
      insertDeleteState.set(insertDelete);
    }

    if (cellType !== undefined) {
      cellTypeState.set(cellType);
    }

    if (verticalAlignment !== undefined) {
      verticalAlignmentState.set(verticalAlignment);
    }

    if (cellResizing !== undefined) {
      cellResizingState.set(cellResizing);
    }

    if (clearContents !== undefined) {
      clearContentsState.set(clearContents);
    }

    if (widthMode !== undefined) {
      widthModeState.set(widthMode);
    }

    if (contextMenuOpen !== undefined) {
      internals.contextMenuOpen = contextMenuOpen;

      contextMenuToggleEmitter.emit();
    }

    if (gripsOpen !== undefined) {
      internals.gripsOpen = gripsOpen;

      gripsToggleEmitter.emit();
    }
  };

  const configPort: TableConfigPort = extendObjectProperties(
    unwrapPort.configPort,
    currentComponentPort.configPort,
    {
      get contextMenuEl() {
        return contextMenuEl;
      },

      get rowEdgeHandleEl() {
        return rowEdgeHandleEl;
      },

      get colEdgeHandleEl() {
        return colEdgeHandleEl;
      },

      get rowGripEl() {
        return rowGripEl;
      },

      get colGripEl() {
        return colGripEl;
      },

      get limits() {
        return tableLimits;
      },

      get quickActions() {
        return quickActionsPort.configPort;
      },

      updateState(params) {
        updateState(params);
      },

      setContextMenu({ open }) {
        updateState({ contextMenuOpen: open });
      },

      setGrips({ open }) {
        updateState({ gripsOpen: open });
      },

      onInsert(callback) {
        return insertEmitter.subscribe(callback);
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

      onChangeWidthMode(callback) {
        return changeWidthModeEmitter.subscribe(callback);
      },

      onGripDragStart(callback) {
        return gripDragStartEmitter.subscribe(callback);
      },
    } satisfies TableConfigPortProps,
  );

  const publicPort: TablePublicPort = extendObjectProperties(
    unwrapPort.publicPort,
    currentComponentPort.publicPort,
    {
      get contextMenuEl() {
        return contextMenuEl;
      },

      get rowEdgeHandleEl() {
        return rowEdgeHandleEl;
      },

      get colEdgeHandleEl() {
        return colEdgeHandleEl;
      },

      get rowGripEl() {
        return rowGripEl;
      },

      get colGripEl() {
        return colGripEl;
      },

      get limits() {
        return tableLimits;
      },

      get quickActions() {
        return quickActionsPort.publicPort;
      },

      get canInsert() {
        return canInsertState.get();
      },

      get contextMenuOpen() {
        return internals.contextMenuOpen;
      },

      get gripsOpen() {
        return internals.gripsOpen;
      },

      get sectionType() {
        return sectionTypeState.get();
      },

      get mergeSplit() {
        return mergeSplitState.get();
      },

      get insertDelete() {
        return insertDeleteState.get();
      },

      get cellType() {
        return cellTypeState.get();
      },

      get verticalAlignment() {
        return verticalAlignmentState.get();
      },

      get cellResizing() {
        return cellResizingState.get();
      },

      get clearContents() {
        return clearContentsState.get();
      },

      get widthMode() {
        return widthModeState.get();
      },

      onCanInsertUpdate(callback) {
        return canInsertState.subscribe(callback);
      },

      onContextMenuToggle(callback) {
        return contextMenuToggleEmitter.subscribe(callback);
      },

      onGripsToggle(callback) {
        return gripsToggleEmitter.subscribe(callback);
      },

      onSectionTypeUpdate(callback) {
        return sectionTypeState.subscribe(callback);
      },

      onMergeSplitUpdate(callback) {
        return mergeSplitState.subscribe(callback);
      },

      onInsertDeleteUpdate(callback) {
        return insertDeleteState.subscribe(callback);
      },

      onCellTypeUpdate(callback) {
        return cellTypeState.subscribe(callback);
      },

      onVerticalAlignmentUpdate(callback) {
        return verticalAlignmentState.subscribe(callback);
      },

      onCellResizingUpdate(callback) {
        return cellResizingState.subscribe(callback);
      },

      onClearContentsUpdate(callback) {
        return clearContentsState.subscribe(callback);
      },

      onWidthModeUpdate(callback) {
        return widthModeState.subscribe(callback);
      },

      insert(params) {
        insertEmitter.emit(params);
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

      // oxlint-disable-next-line no-unused-vars
      changeWidthMode(widthMode) {
        console.warn("Temporarily disabled.");
        // changeWidthModeEmitter.emit(widthMode);
      },

      gripDragStart(params) {
        gripDragStartEmitter.emit(params);
      },
    } satisfies TablePublicPortProps,
  );

  return { configPort, publicPort };
};
