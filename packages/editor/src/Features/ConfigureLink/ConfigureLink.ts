import { validateLinkParams, validateLinkPartialParams } from "#components/Link";
import { componentsName } from "#constants";
import { createComponentLookup } from "#engine-links";

import { handleInlineMenuTriggers, handleSelectionMenuInteraction } from "../_Utilities";
import type { ConfigureLinkParams } from "./ConfigureLink-types";
import { handleDisplayTextRegistration } from "./HandleDisplayTextRegistration";
import { handleLinkInsertion } from "./HandleLinkInsertion";
import { handleLinkPlacementState } from "./HandleLinkPlacementState";
import { handleLinkSelectionState } from "./HandleLinkSelectionState";
import { handleLinkShortcut } from "./HandleLinkShortcut";
import { handleSelectionMenuOpen } from "./HandleSelectionMenuOpen";
import { watchLinkHandles } from "./WatchLinkHandles";

/*
 * Wires up the link feature: the params' validation, the selection menu for inserting or wrapping, display text,
 * placement and selection state, insertion, and a handle for every link with its inline menu, opened and closed by the
 * user's interaction, also with a shortcut. Returns a cleanup function that tears down all of it.
 */
export const configureLink = ({
  configPort,
  editorAPI,
  editorStore,
  componentsStore,
}: ConfigureLinkParams) => {
  const { attrValidators } = componentsStore.get(componentsName.link);

  const componentLookup = createComponentLookup({ editorAPI });

  configPort.registerValidate(({ displayText, attrs }) =>
    validateLinkParams({ attrValidators, displayText, attrs }),
  );

  configPort.registerValidatePartial(({ displayText, attrs }) =>
    validateLinkPartialParams({ attrValidators, displayText, attrs }),
  );

  const { selectionMenuPopoverController, cleanup: selectionMenuInteractionCleanup } =
    handleSelectionMenuInteraction({
      configPort: configPort.selectionMenu,
      editorAPI,
    });

  handleDisplayTextRegistration({ configPort, editorAPI });

  const placementStateCleanup = handleLinkPlacementState({
    configPort,
    editorAPI,
    editorStore,
  });

  const selectionStateCleanup = handleLinkSelectionState({
    configPort,
    editorStore,
    componentLookup,
  });

  const menuOpenCleanup = handleSelectionMenuOpen({
    configPort: configPort.selectionMenu,
    editorAPI,
    selectionMenuPopoverController,
  });

  const inlineMenuTriggers = handleInlineMenuTriggers({
    editorAPI,
    componentLookup,
    componentName: componentsName.link,
  });

  const linkHandlesCleanup = watchLinkHandles({
    configPort,
    editorAPI,
    attrValidators,
    inlineMenuTriggers,
  });

  const shortcutCleanup = handleLinkShortcut({ editorAPI, componentLookup, inlineMenuTriggers });

  const insertionCleanup = handleLinkInsertion({
    configPort,
    editorAPI,
    attrValidators,
    inlineMenuTriggers,
  });

  return () => {
    selectionMenuInteractionCleanup();
    placementStateCleanup();
    selectionStateCleanup();
    menuOpenCleanup();
    shortcutCleanup();
    insertionCleanup();
    linkHandlesCleanup();
    inlineMenuTriggers.cleanup();
  };
};
