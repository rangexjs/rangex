import { createDerivedState, createReadableState, extendObjectProperties } from "#utilities";

import { createQuickActionsPort, createUnwrapPort } from "../../_Utilities";
import { defaultQuickActionsElementOptions } from "../MentionAdapter-default";
import type {
  CreateMentionHandleParams,
  CreateMentionHandleResult,
  MentionConfigHandle,
  MentionConfigHandleProps,
  MentionPublicHandle,
  MentionPublicHandleProps,
} from "./CreateMentionHandle-types";

/*
 * Creates the handle of one mention: the config side holds the component, binds its states and creates/removes its
 * quick actions element, the public side reads them and sends commands to it without exposing the component. Returns the
 * config side; the public side reaches the consumer only with the quick actions element.
 */
export const createMentionHandle = ({
  component,
  scheduler,
  quickActionsRegistry,
}: CreateMentionHandleParams): CreateMentionHandleResult => {
  // States
  const userIdState = createDerivedState({ initialState: "", scheduler });
  const displayTextState = createDerivedState({ initialState: "", scheduler });

  const userId = createReadableState({ state: userIdState });
  const displayText = createReadableState({ state: displayTextState });

  const unwrapPort = createUnwrapPort();
  const quickActionsPort = createQuickActionsPort({
    scheduler,
    quickActionsRegistry,
    defaultOptions: defaultQuickActionsElementOptions,
    getContext: () => ({ handle: publicHandle }),
  });

  const configHandle: MentionConfigHandle = extendObjectProperties(
    unwrapPort.configPort,
    quickActionsPort.configPort,
    {
      get component() {
        return component;
      },

      bindUserId(params) {
        const unbind = userIdState.bind(params);

        return unbind;
      },

      bindDisplayText(params) {
        const unbind = displayTextState.bind(params);

        return unbind;
      },
    } satisfies MentionConfigHandleProps,
  );

  const publicHandle: MentionPublicHandle = extendObjectProperties(
    unwrapPort.publicPort,
    quickActionsPort.publicPort,
    {
      get userId() {
        return userId;
      },

      get displayText() {
        return displayText;
      },
    } satisfies MentionPublicHandleProps,
  );

  return configHandle;
};
