import { positionToSelection } from "#engine-links";
import { assertNever } from "#utilities";

import { getLinkPlacementMode } from "../_Utilities";
import type {
  HandleSelectionMenuOpenParams,
  OpenAtCaretParams,
  OpenForWrapParams,
} from "./HandleSelectionMenuOpen-types";

/*
 * Opens the popover anchored to the caret, for a collapsed selection with no range to position against, the
 * options' caretGap below it.
 */
const openAtCaret = ({
  configPort,
  editorAPI,
  selectionMenuPopoverController,
}: OpenAtCaretParams) => {
  const { caretGap } = configPort.getSelectionMenuOptions();

  positionToSelection({
    editorAPI,
    controller: selectionMenuPopoverController,
    gap: caretGap,
  });
};

/*
 * Opens the popover positioned to a non-collapsed selection, with pre-filled display text, the options' rangeGap
 * below it.
 */
const openForWrap = ({
  configPort,
  editorAPI,
  selectionMenuPopoverController,
}: OpenForWrapParams) => {
  const { rangeGap } = configPort.getSelectionMenuOptions();

  positionToSelection({
    editorAPI,
    controller: selectionMenuPopoverController,
    gap: rangeGap,
  });
};

/*
 * Opens the selection menu popover when requested, anchoring it to the caret or to the
 * selection depending on the current link placement mode. Returns a cleanup function.
 */
export const handleSelectionMenuOpen = ({
  configPort,
  editorAPI,
  selectionMenuPopoverController,
}: HandleSelectionMenuOpenParams) => {
  const unsubscribe = configPort.onShow(() => {
    const mode = getLinkPlacementMode({ editorAPI });

    if (!mode) {
      console.warn("handleSelectionMenuOpen: selection can't take a link.");
      return;
    }

    if (mode.type === "insert") {
      openAtCaret({ configPort, editorAPI, selectionMenuPopoverController });
      return;
    }

    if (mode.type === "wrap") {
      openForWrap({ configPort, editorAPI, selectionMenuPopoverController });
      return;
    }

    assertNever(mode);
  });

  return () => {
    unsubscribe();
  };
};
