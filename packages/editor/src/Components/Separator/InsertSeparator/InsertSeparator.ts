import { getLineBlockComponent } from "../../_Utilities";
import { createSeparator } from "../CreateSeparator";
import { getSeparatorParts } from "../GetSeparatorParts";
import type { InsertSeparatorParams, InsertSeparatorResult } from "./InsertSeparator-types";

/*
 * Inserts a Separator at the selection, in place of an empty ContentLine, and returns its parts.
 */
export const insertSeparator = ({
  blockComponentPlacement,
}: InsertSeparatorParams): InsertSeparatorResult => {
  const separatorLine = createSeparator();
  const blockComponent = getLineBlockComponent({ blockComponentLine: separatorLine });

  blockComponentPlacement.insertBySelection({
    lines: [separatorLine],
    shouldReplaceContentLineIfEmpty: true,
  });

  const separatorParts = getSeparatorParts({ blockComponent });

  return separatorParts;
};
