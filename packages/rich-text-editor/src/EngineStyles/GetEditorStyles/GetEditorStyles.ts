import { EngineGlobalStylesEditor, WidgetElementsEditor } from "../Base";
import { getCommonStyles } from "../GetCommonStyles";

/*
 * Builds the custom style text for the live editor: the common styles plus the styles of what only exists in the
 * editor.
 */
export const getEditorStyles = () => {
  const commonStyles = getCommonStyles();

  const editorStyles = commonStyles + EngineGlobalStylesEditor + WidgetElementsEditor;

  return editorStyles;
};
