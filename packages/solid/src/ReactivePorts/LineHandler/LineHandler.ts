import type { LineHandlerPublicPort } from "@rangex/editor/line-handler";

import { createStateAccessor, type PreserveUndefined } from "../../_Utilities";
import type { ReactiveLineHandlerPort } from "./LineHandler-types";

export const LineHandler = <T extends LineHandlerPublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveLineHandlerPort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveLineHandlerPort>;
  }

  const port: ReactiveLineHandlerPort = {
    lineName: createStateAccessor(publicPort.lineName),
    componentAvailability: createStateAccessor(publicPort.componentAvailability),
    lineLocalNameAvailability: createStateAccessor(publicPort.lineLocalNameAvailability),
    canRemove: createStateAccessor(publicPort.canRemove),
    canDuplicate: createStateAccessor(publicPort.canDuplicate),
    canUnwrap: createStateAccessor(publicPort.canUnwrap),
  };

  return port as PreserveUndefined<T, ReactiveLineHandlerPort>;
};
