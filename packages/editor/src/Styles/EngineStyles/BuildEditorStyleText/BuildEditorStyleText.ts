import { AnchorPositioningEditor, BaseEditor } from "../Base";
import { buildCommonStyleText } from "../BuildCommonStyleText";

/*
 * Builds the custom style text applied to a live editor: the common style text, the editor-only styles, plus the
 * caller's own styles.
 */
export const buildEditorStyleText = (styles: string) => {
  const common = buildCommonStyleText();

  return [common, BaseEditor, AnchorPositioningEditor, styles].join("");
};
