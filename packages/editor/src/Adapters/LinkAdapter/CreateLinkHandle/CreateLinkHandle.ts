import type { LinkAttrsShape } from "#components/Link";
import {
  createDerivedState,
  createEmitter,
  createWritableState,
  extendObjectProperties,
} from "#utilities";

import { createDOMAttrsPort, createInlineMenuPort, createUnwrapPort } from "../../_Utilities";
import { defaultInlineMenuElementOptions } from "../LinkAdapter-default";
import type {
  CreateLinkHandleParams,
  CreateLinkHandleResult,
  LinkConfigHandle,
  LinkConfigHandleProps,
  LinkPublicHandle,
  LinkPublicHandleProps,
  OnSetDisplayTextCallbackFn,
} from "./CreateLinkHandle-types";

/*
 * Creates the handle of one link: the config side holds the component, binds its states and creates/removes its inline
 * menu element, the public side reads them and sends commands to it without exposing the component. Returns the config
 * side; the public side reaches the consumer only with the inline menu element.
 */
export const createLinkHandle = ({
  component,
  scheduler,
  inlineMenuRegistry,
}: CreateLinkHandleParams): CreateLinkHandleResult => {
  // States
  const displayTextState = createDerivedState({ initialState: "", scheduler });

  // CommandListeners
  const setDisplayTextEmitter = createEmitter<OnSetDisplayTextCallbackFn>();

  const displayText = createWritableState({
    state: displayTextState,
    set: (value) => {
      setDisplayTextEmitter.emit(value);
    },
  });

  const unwrapPort = createUnwrapPort();
  const domAttrsPort = createDOMAttrsPort<LinkAttrsShape>({ scheduler });

  const inlineMenuPort = createInlineMenuPort({
    scheduler,
    inlineMenuRegistry,
    defaultOptions: defaultInlineMenuElementOptions,
    getContext: () => ({ handle: publicHandle }),
  });

  const configHandle: LinkConfigHandle = extendObjectProperties(
    unwrapPort.configPort,
    domAttrsPort.configPort,
    inlineMenuPort.configPort,
    {
      get component() {
        return component;
      },

      bindDisplayText(params) {
        const unbind = displayTextState.bind(params);

        return unbind;
      },

      onSetDisplayText(callback) {
        return setDisplayTextEmitter.subscribe(callback);
      },
    } satisfies LinkConfigHandleProps,
  );

  const publicHandle: LinkPublicHandle = extendObjectProperties(
    unwrapPort.publicPort,
    domAttrsPort.publicPort,
    inlineMenuPort.publicPort,
    {
      get displayText() {
        return displayText;
      },
    } satisfies LinkPublicHandleProps,
  );

  return configHandle;
};
