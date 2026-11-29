import { registerTailwindProperties } from "../_Utilities";
import type { CreateEditorStyleParams, CreateEditorStyleResult } from "./CreateEditorStyle-types";

import globalStyles from "../../ComponentStyles/global.css?inline";

/*
 * Creates the stylesheet of the editor's UI: the global styles followed by the editor container's styles. Registers
 * its Tailwind @property rules on the document (see registerTailwindProperties); the returned cleanup unregisters them.
 */
export const createEditorStyle = ({
  containerStyles,
}: CreateEditorStyleParams): CreateEditorStyleResult => {
  const editorStyle = new CSSStyleSheet();
  editorStyle.replaceSync(globalStyles + containerStyles);

  const cleanup = registerTailwindProperties({ styleSheet: editorStyle });

  return { editorStyle, cleanup };
};
