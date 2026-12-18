import type { BlockQuotePublicHandle } from "@rangex/editor/block-quote";

import { createStateAccessor } from "../../../_Utilities";
import type { ReactiveBlockQuoteHandle } from "./BlockQuoteHandle-types";

export const BlockQuoteHandle = (
  publicHandle: BlockQuotePublicHandle,
): ReactiveBlockQuoteHandle => {
  const handle: ReactiveBlockQuoteHandle = {
    quickActionsOpen: createStateAccessor(publicHandle.quickActionsOpen),
  };

  return handle;
};
