import { getLineBlockComponent } from "../../_Utilities";
import { createSourcePlaceholder } from "../CreateSourcePlaceholder";
import { getSourcePlaceholderParts } from "../GetSourcePlaceholderParts";
import type {
  InsertSourcePlaceholderParams,
  InsertSourcePlaceholderResult,
} from "./InsertSourcePlaceholder-types";

/*
 * Inserts a source placeholder at the selection, in place of an empty ContentLine, and returns its parts.
 */
export const insertSourcePlaceholder = ({
  blockComponentPlacement,
}: InsertSourcePlaceholderParams): InsertSourcePlaceholderResult => {
  const sourcePlaceholderLine = createSourcePlaceholder();
  const blockComponent = getLineBlockComponent({ blockComponentLine: sourcePlaceholderLine });

  blockComponentPlacement.insertBySelection({
    lines: [sourcePlaceholderLine],
    shouldReplaceContentLineIfEmpty: true,
  });

  const sourcePlaceholderParts = getSourcePlaceholderParts({ blockComponent });

  return sourcePlaceholderParts;
};
