import type { TablePublicPort } from "@rangex/editor/table";

import { createStateAccessor, type PreserveUndefined } from "../../_Utilities";
import type { ReactiveTablePort } from "./Table-types";

export const Table = <T extends TablePublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveTablePort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveTablePort>;
  }

  const port: ReactiveTablePort = {
    canInsert: createStateAccessor(publicPort.canInsert),
    selectionActive: createStateAccessor(publicPort.selectionActive),
  };

  return port as PreserveUndefined<T, ReactiveTablePort>;
};
