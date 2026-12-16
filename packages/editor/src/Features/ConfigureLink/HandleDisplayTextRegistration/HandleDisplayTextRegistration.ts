import { assertNever } from "#utilities";

import { getLinkPlacementMode } from "../_Utilities";
import type {
  GetDisplayTextFromSelectionParams,
  GetDisplayTextInfoResult,
  HandleDisplayTextRegistrationParams,
} from "./HandleDisplayTextRegistration-types";

/*
 * Resolves the display text from the current selection: empty for an insert, the selected
 * text when it wraps into a single link, none when it wraps into several.
 */
const getDisplayTextFromSelection = ({
  editorAPI,
}: GetDisplayTextFromSelectionParams): GetDisplayTextInfoResult => {
  const mode = getLinkPlacementMode({ editorAPI });

  if (!mode) {
    return null;
  }

  if (mode.type === "insert") {
    return { type: "insert" };
  }

  if (mode.type === "wrap") {
    const { segments } = mode;

    if (segments.length > 1) {
      return { type: "multiple-wrap" };
    }

    const [segment] = segments;

    if (!segment) {
      throw new Error("Wrap mode is missing its segment.");
    }

    const { startText, startOffset, endText, endOffset } = segment.getBoundaryPoints();

    const value = editorAPI.getPlainText({
      fromNode: startText,
      fromOffset: startOffset,
      toNode: endText,
      toOffset: endOffset,
    });

    return { type: "single-wrap", value };
  }

  return assertNever(mode);
};

/*
 * Registers the display text provider on the config port, sourcing the value from the current selection.
 */
export const handleDisplayTextRegistration = ({
  configPort,
  editorAPI,
}: HandleDisplayTextRegistrationParams) => {
  configPort.registerDisplayText(() => {
    const displayText = getDisplayTextFromSelection({ editorAPI });

    return displayText;
  });
};
