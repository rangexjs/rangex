import type { ListPublicPort } from "@rangex/editor/list";

import { createStateAccessor, type PreserveUndefined } from "../../_Utilities";
import type { ReactiveListPort } from "./List-types";

export const List = <T extends ListPublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveListPort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveListPort>;
  }

  const port: ReactiveListPort = {
    canInsert: createStateAccessor(publicPort.canInsert),
    canWrap: createStateAccessor(publicPort.canWrap),
    selectionActive: createStateAccessor(publicPort.selectionActive),
    localName: createStateAccessor(publicPort.localName),
  };

  return port as PreserveUndefined<T, ReactiveListPort>;
};
