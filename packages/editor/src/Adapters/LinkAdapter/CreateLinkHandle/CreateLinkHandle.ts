import type { LinkAttrsShape } from "#components/Link";
import {
  createDerivedState,
  createEmitter,
  createReadableState,
  createWritableState,
  extendObjectProperties,
} from "#utilities";

import { createDOMAttrsPort, createUnwrapPort } from "../../_Utilities";
import type {
  CreateLinkHandleParams,
  CreateLinkHandleResult,
  LinkConfigHandle,
  LinkConfigHandleProps,
  LinkHandleInternals,
  LinkPublicHandle,
  LinkPublicHandleProps,
  OnSetDisplayTextCallbackFn,
} from "./CreateLinkHandle-types";

/*
 * Creates the handle of one link: the config side holds the component, binds its states and creates/removes its link
 * menu element, the public side reads them and sends commands to it without exposing the component. Returns the config
 * side; the public side reaches the consumer only with the link menu element.
 */
export const createLinkHandle = ({
  component,
  scheduler,
  linkMenuRegistry,
}: CreateLinkHandleParams): CreateLinkHandleResult => {
  const internals: LinkHandleInternals = {
    linkMenuElement: null,
  };

  // States
  const displayTextState = createDerivedState({ initialState: "", scheduler });
  const linkMenuOpenState = createDerivedState({ initialState: false, scheduler });

  // CommandListeners
  const setDisplayTextEmitter = createEmitter<OnSetDisplayTextCallbackFn>();

  const displayText = createWritableState({
    state: displayTextState,
    set: (value) => {
      setDisplayTextEmitter.emit(value);
    },
  });

  const linkMenuOpen = createReadableState({ state: linkMenuOpenState });

  const unwrapPort = createUnwrapPort();
  const domAttrsPort = createDOMAttrsPort<LinkAttrsShape>({ scheduler });

  const configHandle: LinkConfigHandle = extendObjectProperties(
    unwrapPort.configPort,
    domAttrsPort.configPort,
    {
      get component() {
        return component;
      },

      bindDisplayText(params) {
        const unbind = displayTextState.bind(params);

        return unbind;
      },

      bindLinkMenuOpen(params) {
        const unbind = linkMenuOpenState.bind(params);

        return unbind;
      },

      onSetDisplayText(callback) {
        return setDisplayTextEmitter.subscribe(callback);
      },

      createLinkMenuElement() {
        if (internals.linkMenuElement) {
          throw new Error("Link menu element was already created.");
        }

        const element = linkMenuRegistry.create({ handle: publicHandle });

        internals.linkMenuElement = element;

        return element;
      },

      removeLinkMenuElement() {
        if (!internals.linkMenuElement) {
          throw new Error("Link menu element wasn't created.");
        }

        linkMenuRegistry.remove(internals.linkMenuElement);

        internals.linkMenuElement = null;
      },
    } satisfies LinkConfigHandleProps,
  );

  const publicHandle: LinkPublicHandle = extendObjectProperties(
    unwrapPort.publicPort,
    domAttrsPort.publicPort,
    {
      get displayText() {
        return displayText;
      },

      get linkMenuOpen() {
        return linkMenuOpen;
      },
    } satisfies LinkPublicHandleProps,
  );

  return configHandle;
};
