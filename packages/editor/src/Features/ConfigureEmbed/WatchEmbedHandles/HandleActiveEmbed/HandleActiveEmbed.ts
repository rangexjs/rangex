import { dataAnchorName } from "@rangex/core";

import type {
  ActiveEmbedInternals,
  HandleActiveEmbedParams,
  SetActiveEmbedParams,
  UnsetActiveEmbedParams,
} from "./HandleActiveEmbed-types";

const activeEmbedProperty = "--rx-active-embed";

const setActiveEmbed = ({ editorAPI, component, internals }: SetActiveEmbedParams) => {
  internals.anchorName = component.getAttribute(dataAnchorName);

  editorAPI.host.style.setProperty(activeEmbedProperty, internals.anchorName);
};

const unsetActiveEmbed = ({ editorAPI, internals }: UnsetActiveEmbedParams) => {
  const { style } = editorAPI.host;

  // Another embed may have become the active one since
  if (style.getPropertyValue(activeEmbedProperty) === internals.anchorName) {
    style.removeProperty(activeEmbedProperty);
  }

  internals.anchorName = null;
};

/*
 * Makes the embed the editor's active one while its quick actions are open, by setting its anchor name on the editor's
 * host. The styles let the pointer into the active embed's iframe only: the editor doesn't get the events of an iframe,
 * so a tap on it couldn't open its quick actions. Returns a cleanup function.
 */
export const handleActiveEmbed = ({
  configHandle,
  component,
  editorAPI,
}: HandleActiveEmbedParams) => {
  const internals: ActiveEmbedInternals = { anchorName: null };

  const unsubscribeQuickActionsOpen = configHandle.quickActionsOpen.subscribe((isOpen) => {
    if (isOpen) {
      setActiveEmbed({ editorAPI, component, internals });

      return;
    }

    unsetActiveEmbed({ editorAPI, internals });
  });

  return () => {
    unsubscribeQuickActionsOpen();
    unsetActiveEmbed({ editorAPI, internals });
  };
};
