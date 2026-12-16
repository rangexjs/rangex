import type { ListPublicHandle } from "@rangex/editor/list";

import { createStateAccessor } from "../../../_Utilities";
import type { ReactiveListHandle } from "./ListHandle-types";

export const ListHandle = (publicHandle: ListPublicHandle): ReactiveListHandle => {
  const handle: ReactiveListHandle = {
    localName: createStateAccessor(publicHandle.localName),
    quickActionsOpen: createStateAccessor(publicHandle.quickActionsOpen),
  };

  return handle;
};
