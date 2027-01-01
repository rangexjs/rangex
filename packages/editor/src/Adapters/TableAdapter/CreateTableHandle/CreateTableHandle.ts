import type { TableWidthMode } from "@rangex/core";

import {
  createDerivedState,
  createEmitter,
  createReadableState,
  createWritableState,
  extendObjectProperties,
} from "#utilities";

import { createQuickActionsPort, createRemovePort } from "../../_Utilities";
import {
  defaultContextMenuElementOptions,
  defaultEdgeHandleElementOptions,
  defaultGripElementOptions,
  defaultQuickActionsElementOptions,
  defaultTouchCellSelectElementOptions,
} from "../TableAdapter-default";
import type { TableAxis, TableLimitReachedState } from "../TableAdapter-types";
import { createTableActionsPort } from "./CreateTableActionsPort";
import { createTableContextMenuPort } from "./CreateTableContextMenuPort";
import { createTableEdgeHandlesPort } from "./CreateTableEdgeHandlesPort";
import { createTableGripsPort } from "./CreateTableGripsPort";
import type {
  CreateTableHandleParams,
  CreateTableHandleResult,
  OnSetWidthModeCallbackFn,
  TableConfigHandle,
  TableConfigHandleProps,
  TablePublicHandle,
  TablePublicHandleProps,
} from "./CreateTableHandle-types";
import { createTableTouchCellSelectionPort } from "./CreateTableTouchCellSelectionPort";

/*
 * Creates the handle of one table: the config side holds the component, binds its states and creates/removes its
 * elements, the public side reads and changes the table without exposing the component. Returns the config side; the
 * public side reaches the consumer only with the elements.
 */
export const createTableHandle = ({
  component,
  scheduler,
  quickActionsRegistry,
  contextMenuRegistry,
  edgeHandleRegistry,
  gripRegistry,
  touchCellSelectRegistry,
}: CreateTableHandleParams): CreateTableHandleResult => {
  const widthModeState = createDerivedState<TableWidthMode>({ initialState: "full", scheduler });
  const limitReachedState = createDerivedState<TableLimitReachedState>({
    initialState: { row: false, col: false },
    scheduler,
  });

  const setWidthModeEmitter = createEmitter<OnSetWidthModeCallbackFn>();

  const getAxisContext = (axis: TableAxis) => {
    const axisContext = { handle: publicHandle, axis };

    return axisContext;
  };

  const removePort = createRemovePort();
  const quickActionsPort = createQuickActionsPort({
    scheduler,
    quickActionsRegistry,
    defaultOptions: defaultQuickActionsElementOptions,
    getContext: () => ({ handle: publicHandle }),
  });
  const actionsPort = createTableActionsPort({ scheduler });
  const contextMenuPort = createTableContextMenuPort({
    scheduler,
    contextMenuRegistry,
    defaultOptions: defaultContextMenuElementOptions,
    getContext: () => ({ handle: publicHandle }),
  });
  const edgeHandlesPort = createTableEdgeHandlesPort({
    edgeHandleRegistry,
    defaultOptions: defaultEdgeHandleElementOptions,
    getContext: getAxisContext,
  });
  const gripsPort = createTableGripsPort({
    scheduler,
    gripRegistry,
    defaultOptions: defaultGripElementOptions,
    getContext: getAxisContext,
  });
  const touchCellSelectionPort = createTableTouchCellSelectionPort({
    scheduler,
    touchCellSelectRegistry,
    defaultOptions: defaultTouchCellSelectElementOptions,
    getContext: (params) => ({ handle: publicHandle, ...params }),
  });

  const configHandle: TableConfigHandle = extendObjectProperties(
    removePort.configPort,
    quickActionsPort.configPort,
    actionsPort.configPort,
    contextMenuPort.configPort,
    edgeHandlesPort.configPort,
    gripsPort.configPort,
    touchCellSelectionPort.configPort,
    {
      get component() {
        return component;
      },

      bindWidthMode(params) {
        const unbind = widthModeState.bind(params);

        return unbind;
      },

      bindLimitReached(params) {
        const unbind = limitReachedState.bind(params);

        return unbind;
      },

      onSetWidthMode(callback) {
        const unsubscribe = setWidthModeEmitter.subscribe(callback);

        return unsubscribe;
      },
    } satisfies TableConfigHandleProps,
  );

  const widthMode = createWritableState({
    state: widthModeState,
    set: (value) => {
      setWidthModeEmitter.emit(value);
    },
  });

  const limitReached = createReadableState({ state: limitReachedState });

  const publicHandle: TablePublicHandle = extendObjectProperties(
    removePort.publicPort,
    quickActionsPort.publicPort,
    actionsPort.publicPort,
    contextMenuPort.publicPort,
    gripsPort.publicPort,
    touchCellSelectionPort.publicPort,
    {
      get widthMode() {
        return widthMode;
      },

      get limitReached() {
        return limitReached;
      },
    } satisfies TablePublicHandleProps,
  );

  return configHandle;
};
