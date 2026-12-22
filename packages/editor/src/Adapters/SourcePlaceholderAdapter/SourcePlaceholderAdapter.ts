import { createDerivedState, createEmitter, createReadableState } from "#utilities";

import { createElementRegistry, sourceTypes } from "../_Utilities";
import { createSourcePlaceholderHandle } from "./CreateSourcePlaceholderHandle";
import type {
  CreateSourcePlaceholderAdapterParams,
  CreateSourcePlaceholderAdapterResult,
  OnInsertCallbackFn,
  SlottedElementContext,
  SourcePlaceholderConfigPort,
  SourcePlaceholderConfigPortProps,
  SourcePlaceholderPublicPort,
  SourcePlaceholderPublicPortProps,
} from "./SourcePlaceholderAdapter-types";

export const createSourcePlaceholderAdapter = (
  ...params: CreateSourcePlaceholderAdapterParams
): CreateSourcePlaceholderAdapterResult => {
  const [_settings, { componentsStore, editorHost, scheduler }] = params;

  // States
  const canInsertState = createDerivedState({ initialState: false, scheduler });

  const canInsert = createReadableState({ state: canInsertState });

  // CommandListeners
  const insertEmitter = createEmitter<OnInsertCallbackFn>();

  const slottedElementRegistry = createElementRegistry<SlottedElementContext, never>({
    container: editorHost,
  });

  const configPort: SourcePlaceholderConfigPort = {
    bindCanInsert(params) {
      const unbind = canInsertState.bind(params);

      return unbind;
    },

    onInsert(callback) {
      return insertEmitter.subscribe(callback);
    },

    createHandle(component) {
      const configHandle = createSourcePlaceholderHandle({
        component,
        scheduler,
        slottedElementRegistry,
      });

      return configHandle;
    },
  } satisfies SourcePlaceholderConfigPortProps;

  const publicPort: SourcePlaceholderPublicPort = {
    get canInsert() {
      return canInsert;
    },

    get supportedSourceTypes() {
      return sourceTypes.filter((type) => componentsStore.has(type));
    },

    insert() {
      insertEmitter.emit();
    },

    registerSlottedElement(mount) {
      slottedElementRegistry.register(mount);
    },
  } satisfies SourcePlaceholderPublicPortProps;

  return { configPort, publicPort };
};
