import type { CaretMenuPublicPort } from "@rangex/editor";

import { createStateAccessor } from "../../../../_Utilities";
import type { ReactiveCaretMenuPort } from "./CaretMenu-types";

export const CaretMenu = (publicPort: CaretMenuPublicPort): ReactiveCaretMenuPort => {
  const port: ReactiveCaretMenuPort = {
    open: createStateAccessor(publicPort.open),
    query: createStateAccessor(publicPort.query),
    activeIndex: createStateAccessor(publicPort.activeIndex),
    itemCount: createStateAccessor(publicPort.itemCount),
  };

  return port;
};
