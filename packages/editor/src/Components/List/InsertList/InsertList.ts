import { getLineBlockComponent } from "../../_Utilities";
import { createList } from "../CreateList";
import { getListParts } from "../GetListParts";
import type { InsertListParams, InsertListResult } from "./InsertList-types";

/*
 * Inserts a list holding an empty item at the selection, in place of an empty ContentLine, and returns its parts.
 */
export const insertList = ({
  blockComponentPlacement,
  localName,
}: InsertListParams): InsertListResult => {
  const listLine = createList({ localName });
  const blockComponent = getLineBlockComponent({ blockComponentLine: listLine });

  blockComponentPlacement.insertBySelection({
    lines: [listLine],
    shouldReplaceContentLineIfEmpty: true,
  });

  const listParts = getListParts({ blockComponent });

  return listParts;
};
