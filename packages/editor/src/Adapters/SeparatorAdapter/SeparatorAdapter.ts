import {
  createDerivedState,
  createEmitter,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import { createElementRegistry } from "../_Utilities";
import { createSeparatorHandle } from "./CreateSeparatorHandle";
import type {
  CreateSeparatorAdapterParams,
  CreateSeparatorAdapterResult,
  OnInsertCallbackFn,
  QuickActionsElementContext,
  QuickActionsElementOptions,
  SeparatorConfigPort,
  SeparatorConfigPortProps,
  SeparatorPublicPort,
  SeparatorPublicPortProps,
} from "./SeparatorAdapter-types";

export const createSeparatorAdapter = (
  ...params: CreateSeparatorAdapterParams
): CreateSeparatorAdapterResult => {
  const [_settings, { floatingContainer, scheduler }] = params;

  // States
  const canInsertState = createDerivedState({ initialState: false, scheduler });

  const canInsert = createReadableState({ state: canInsertState });

  // CommandListeners
  const insertEmitter = createEmitter<OnInsertCallbackFn>();

  const quickActionsRegistry = createElementRegistry<
    QuickActionsElementContext,
    QuickActionsElementOptions
  >({
    container: floatingContainer,
  });

  const configPort: SeparatorConfigPort = extendObjectProperties({}, {
    bindCanInsert(params) {
      const unbind = canInsertState.bind(params);

      return unbind;
    },

    onInsert(callback) {
      return insertEmitter.subscribe(callback);
    },

    createHandle(component) {
      const configHandle = createSeparatorHandle({ component, scheduler, quickActionsRegistry });

      return configHandle;
    },
  } satisfies SeparatorConfigPortProps);

  const publicPort: SeparatorPublicPort = extendObjectProperties({}, {
    get canInsert() {
      return canInsert;
    },

    insert() {
      insertEmitter.emit();
    },

    registerQuickActionsElement(mount, options) {
      quickActionsRegistry.register(mount, options);
    },
  } satisfies SeparatorPublicPortProps);

  return { configPort, publicPort };
};
