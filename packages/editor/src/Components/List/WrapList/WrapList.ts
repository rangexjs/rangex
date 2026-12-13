import { getLineBlockComponent } from "../../_Utilities";
import { createList } from "../CreateList";
import { getListParts } from "../GetListParts";
import type { WrapListParams, WrapListResult } from "./WrapList-types";

/*
 * Wraps the lines of the given range into a new list, one item each, and returns its parts.
 */
export const wrapList = ({
  blockComponentPlacement,
  localName,
  fromNode,
  fromOffset,
  toNode,
  toOffset,
}: WrapListParams): WrapListResult => {
  const listLine = createList({ localName });
  const blockComponent = getLineBlockComponent({ blockComponentLine: listLine });

  const listParts = getListParts({ blockComponent });

  blockComponentPlacement.wrap({
    fromNode,
    fromOffset,
    toNode,
    toOffset,
    blockComponentLine: listLine,
    target: listParts.list,
  });

  return listParts;
};
