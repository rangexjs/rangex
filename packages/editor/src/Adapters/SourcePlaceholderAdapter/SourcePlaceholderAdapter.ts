import { createEmitter, createStateEmitter, extendObjectProperties } from "#utilities";

import { sourceTypes } from "../_Utilities";
import type {
  CreateSourcePlaceholderAdapterParams,
  CreateSourcePlaceholderAdapterResult,
  OnInsertCallbackFn,
  OnResolveCallbackFn,
  SourcePlaceholderConfigPort,
  SourcePlaceholderConfigPortProps,
  SourcePlaceholderInternals,
  SourcePlaceholderPublicPort,
  SourcePlaceholderPublicPortProps,
  UpdateStateParams,
} from "./SourcePlaceholderAdapter-types";

export const createSourcePlaceholderAdapter = (
  ...params: CreateSourcePlaceholderAdapterParams
): CreateSourcePlaceholderAdapterResult => {
  const [_settings, { adapterBus, componentsStore }] = params;

  adapterBus.registerAdapter("sourcePlaceholder");

  const internals: SourcePlaceholderInternals = {
    // Rest
    registerSlottedElement: null,
  };

  const slottedElements: Set<HTMLDivElement> = new Set();
  const disposes: Map<HTMLDivElement, () => void> = new Map();

  // States
  const canInsertState = createStateEmitter<boolean>(false);

  // CommandListeners
  const insertEmitter = createEmitter<OnInsertCallbackFn>();
  const resolveEmitter = createEmitter<OnResolveCallbackFn>();

  const updateState = ({ canInsert }: UpdateStateParams) => {
    if (canInsert !== undefined) {
      canInsertState.set(canInsert);
    }
  };

  const configPort: SourcePlaceholderConfigPort = extendObjectProperties({}, {
    createSlottedElement() {
      const container = document.createElement("div");

      slottedElements.add(container);

      const dispose = internals.registerSlottedElement?.(container);

      if (dispose) {
        disposes.set(container, dispose);
      }

      return container;
    },

    removeSlottedElement(container) {
      if (!slottedElements.has(container)) {
        throw new Error("Container wasn't registered.");
      }

      const dispose = disposes.get(container);
      dispose?.();
      disposes.delete(container);
      slottedElements.delete(container);
    },

    updateState(params) {
      updateState(params);
    },

    onInsert(callback) {
      return insertEmitter.subscribe(callback);
    },

    onResolve(callback) {
      return resolveEmitter.subscribe(callback);
    },
  } satisfies SourcePlaceholderConfigPortProps);

  const publicPort: SourcePlaceholderPublicPort = extendObjectProperties({}, {
    get canInsert() {
      return canInsertState.get();
    },

    get supportedSourceTypes() {
      return sourceTypes.filter((type) => componentsStore.has(type));
    },

    registerSlottedElement(callback) {
      internals.registerSlottedElement = callback;

      for (const element of slottedElements) {
        disposes.get(element)?.();

        const dispose = internals.registerSlottedElement(element);
        disposes.set(element, dispose);
      }
    },

    onCanInsertUpdate(callback) {
      return canInsertState.subscribe(callback);
    },

    insert() {
      insertEmitter.emit();
    },

    resolve(params) {
      resolveEmitter.emit(params);
    },
  } satisfies SourcePlaceholderPublicPortProps);

  return { configPort, publicPort };
};
