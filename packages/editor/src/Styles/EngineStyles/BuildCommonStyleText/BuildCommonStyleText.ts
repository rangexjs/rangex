import { AttributeStyles } from "../Base";
import { Source, Table } from "../Components";
import { BlockComponentLine, GlyphFormatter } from "../EditorElements";

/*
 * Concatenates every bucket's common style text (shared by editor and view mode) into one style text.
 */
export const buildCommonStyleText = () => {
  return [AttributeStyles, Source, Table, BlockComponentLine, GlyphFormatter].join("");
};
