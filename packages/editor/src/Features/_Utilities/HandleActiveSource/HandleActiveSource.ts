import { dataAnchorName } from "@rangex/core";

import type {
  ActiveSourceInternals,
  HandleActiveSourceParams,
  SetActiveSourceParams,
  UnsetActiveSourceParams,
} from "./HandleActiveSource-types";

const activeSourceProperty = "--rx-active-source";

const setActiveSource = ({ editorAPI, component, internals }: SetActiveSourceParams) => {
  internals.anchorName = component.getAttribute(dataAnchorName);

  editorAPI.host.style.setProperty(activeSourceProperty, internals.anchorName);
};

const unsetActiveSource = ({ editorAPI, internals }: UnsetActiveSourceParams) => {
  const { style } = editorAPI.host;

  // Another component may have become the active one since
  if (style.getPropertyValue(activeSourceProperty) === internals.anchorName) {
    style.removeProperty(activeSourceProperty);
  }

  internals.anchorName = null;
};

/*
 * Makes an image, video, audio or embed the editor's active source while its quick actions are open, by setting its
 * anchor name on the editor's host. The styles let the pointer into the active source only: an iframe, and a player's
 * controls in Chrome on touch, keep their events to themselves, so a tap on them couldn't open the quick actions.
 * Returns a cleanup function.
 */
export const handleActiveSource = <AnchorName extends string>({
  configPort,
  component,
  editorAPI,
}: HandleActiveSourceParams<AnchorName>) => {
  const internals: ActiveSourceInternals = { anchorName: null };

  const unsubscribeQuickActionsOpen = configPort.quickActionsOpen.subscribe((isOpen) => {
    if (isOpen) {
      setActiveSource({ editorAPI, component, internals });

      return;
    }

    unsetActiveSource({ editorAPI, internals });
  });

  return () => {
    unsubscribeQuickActionsOpen();
    unsetActiveSource({ editorAPI, internals });
  };
};
