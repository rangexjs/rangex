import { createEmitter, extendObjectProperties } from "#utilities";

import { createRemovePort } from "../../_Utilities";
import type {
  CreateSourcePlaceholderHandleParams,
  CreateSourcePlaceholderHandleResult,
  OnResolveCallbackFn,
  SourcePlaceholderConfigHandle,
  SourcePlaceholderConfigHandleProps,
  SourcePlaceholderHandleInternals,
  SourcePlaceholderPublicHandle,
  SourcePlaceholderPublicHandleProps,
} from "./CreateSourcePlaceholderHandle-types";

/*
 * Creates the handle of one source placeholder: the config side holds the component and creates/removes its slotted
 * element, the public side sends resolve and remove to it without exposing the component. Returns the config side; the
 * public side reaches the consumer only with the slotted element.
 */
export const createSourcePlaceholderHandle = ({
  component,
  slottedElementRegistry,
}: CreateSourcePlaceholderHandleParams): CreateSourcePlaceholderHandleResult => {
  const internals: SourcePlaceholderHandleInternals = {
    slottedElement: null,
  };

  const removePort = createRemovePort();

  // CommandListeners
  const resolveEmitter = createEmitter<OnResolveCallbackFn>();

  const configHandle: SourcePlaceholderConfigHandle = extendObjectProperties(
    removePort.configPort,
    {
      get component() {
        return component;
      },

      onResolve(callback) {
        return resolveEmitter.subscribe(callback);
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
      resolve(detail) {
        resolveEmitter.emit(detail);
      },
    } satisfies SourcePlaceholderPublicHandleProps,
  );

  return configHandle;
};
