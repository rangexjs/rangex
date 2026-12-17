import { createBlockComponentPlacement } from "#engine-links";

import { handleCaretMenuAppearance, handleCaretMenuNavigation } from "../_Utilities";
import { getCommandMenuQuery } from "./_Utilities";
import type { ConfigureCommandMenuParams } from "./ConfigureCommandMenu-types";
import { handleCommandMenuAvailableItems } from "./HandleCommandMenuAvailableItems";
import { handleCommandMenuBeforeSelect } from "./HandleCommandMenuBeforeSelect";

/*
 * Wires up the command menu: keeping its available items in sync with the selection, stripping the triggering /query
 * text before an item is selected, and driving the caret-anchored overlay's query state and visibility. Returns a
 * cleanup function.
 */
export const configureCommandMenu = ({
  componentsStore,
  configPort,
  editorAPI,
  editorStore,
}: ConfigureCommandMenuParams) => {
  const blockComponentPlacement = createBlockComponentPlacement({
    editorAPI,
    componentsStore,
  });

  const availableItemsCleanup = handleCommandMenuAvailableItems({
    configPort,
    editorAPI,
    editorStore,
    blockComponentPlacement,
  });

  const beforeSelectCleanup = handleCommandMenuBeforeSelect({
    configPort,
    editorAPI,
  });

  const caretMenuCleanup = handleCaretMenuAppearance({
    port: configPort.caretMenu,
    editorAPI,
    editorStore,
    getQuery: getCommandMenuQuery,
  });

  const caretMenuNavigationCleanup = handleCaretMenuNavigation({
    port: configPort.caretMenu,
    editorAPI,
  });

  return () => {
    availableItemsCleanup();
    beforeSelectCleanup();
    caretMenuCleanup();
    caretMenuNavigationCleanup();
  };
};
