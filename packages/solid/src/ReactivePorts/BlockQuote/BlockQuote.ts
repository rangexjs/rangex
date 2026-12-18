import type { BlockQuotePublicPort } from "@rangex/editor/block-quote";

import { createStateAccessor, type PreserveUndefined } from "../../_Utilities";
import type { ReactiveBlockQuotePort } from "./BlockQuote-types";

export const BlockQuote = <T extends BlockQuotePublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveBlockQuotePort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveBlockQuotePort>;
  }

  const port: ReactiveBlockQuotePort = {
    canInsert: createStateAccessor(publicPort.canInsert),
    canWrap: createStateAccessor(publicPort.canWrap),
    selectionActive: createStateAccessor(publicPort.selectionActive),
  };

  return port as PreserveUndefined<T, ReactiveBlockQuotePort>;
};
