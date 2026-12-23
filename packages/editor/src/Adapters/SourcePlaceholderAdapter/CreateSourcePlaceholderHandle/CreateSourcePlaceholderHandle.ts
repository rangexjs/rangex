import {
  createDerivedState,
  createEmitter,
  createReadableState,
  extendObjectProperties,
} from "#utilities";

import { createRemovePort } from "../../_Utilities";
import type {
  CreateSourcePlaceholderHandleParams,
  CreateSourcePlaceholderHandleResult,
  OnFileDropCallbackFn,
  OnInsertSourceCallbackFn,
  SourcePlaceholderConfigHandle,
  SourcePlaceholderConfigHandleProps,
  SourcePlaceholderHandleInternals,
  SourcePlaceholderPublicHandle,
  SourcePlaceholderPublicHandleProps,
} from "./CreateSourcePlaceholderHandle-types";

/*
 * Creates the handle of one source placeholder: the config side holds the component and creates/removes its slotted
 * element, the public side sends insertSource and remove to it without exposing the component. Returns the config side;
 * the public side reaches the consumer only with the slotted element.
 */
export const createSourcePlaceholderHandle = ({
  component,
  scheduler,
  slottedElementRegistry,
}: CreateSourcePlaceholderHandleParams): CreateSourcePlaceholderHandleResult => {
  const internals: SourcePlaceholderHandleInternals = {
    slottedElement: null,
  };

  // States
  const dragActiveState = createDerivedState({ initialState: false, scheduler });

  const dragActive = createReadableState({ state: dragActiveState });

  const removePort = createRemovePort();

  // CommandListeners
  const insertSourceEmitter = createEmitter<OnInsertSourceCallbackFn>();
  const fileDropEmitter = createEmitter<OnFileDropCallbackFn>();

  const configHandle: SourcePlaceholderConfigHandle = extendObjectProperties(
    removePort.configPort,
    {
      get component() {
        return component;
      },

      bindDragActive(params) {
        const unbind = dragActiveState.bind(params);

        return unbind;
      },

      onInsertSource(callback) {
        return insertSourceEmitter.subscribe(callback);
      },

      notifyFileDrop(file) {
        fileDropEmitter.emit(file);
      },

      createSlottedElement() {
        if (internals.slottedElement) {
          throw new Error("Slotted element was already created.");
        }

        const element = slottedElementRegistry.create({ handle: publicHandle });

        internals.slottedElement = element;

        return element;
      },

      removeSlottedElement() {
        if (!internals.slottedElement) {
          throw new Error("Slotted element wasn't created.");
        }

        slottedElementRegistry.remove(internals.slottedElement);

        internals.slottedElement = null;
      },
    } satisfies SourcePlaceholderConfigHandleProps,
  );

  const publicHandle: SourcePlaceholderPublicHandle = extendObjectProperties(
    removePort.publicPort,
    {
      get dragActive() {
        return dragActive;
      },

      onFileDrop(callback) {
        return fileDropEmitter.subscribe(callback);
      },

      insertSource(...params) {
        insertSourceEmitter.emit(params);
      },
    } satisfies SourcePlaceholderPublicHandleProps,
  );

  return configHandle;
};
