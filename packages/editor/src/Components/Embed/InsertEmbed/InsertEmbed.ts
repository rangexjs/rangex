import { getLineBlockComponent } from "../../_Utilities";
import { createEmbed } from "../CreateEmbed";
import { getEmbedParts } from "../GetEmbedParts";
import type { InsertEmbedParams, InsertEmbedResult } from "./InsertEmbed-types";

/*
 * Inserts an embed with the given attributes at the selection, in place of an empty ContentLine, and returns its parts.
 * The attributes must be valid (see validateEmbedPlacement).
 */
export const insertEmbed = ({
  blockComponentPlacement,
  attrs,
}: InsertEmbedParams): InsertEmbedResult => {
  const embedLine = createEmbed({ attrs });
  const blockComponent = getLineBlockComponent({ blockComponentLine: embedLine });

  blockComponentPlacement.insertBySelection({
    lines: [embedLine],
    shouldReplaceContentLineIfEmpty: true,
  });

  const embedParts = getEmbedParts({ blockComponent });

  return embedParts;
};
