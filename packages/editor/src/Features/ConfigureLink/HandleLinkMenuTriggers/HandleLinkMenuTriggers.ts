import {
  EditorRange,
  editorSelectionChangeEventType,
  inlineComponentRole,
  isEditorNode,
} from "@rangex/core";

import { componentsName } from "#constants";

import type {
  HandleLinkMenuTriggersParams,
  RegisterClickParams,
  RegisterSelectionChangeParams,
} from "./HandleLinkMenuTriggers-types";

/*
 * Registers one delegated click handler for every link: a click on the link containing the selection opens its link
 * menu when configured to open on click.
 */
const registerClick = ({
  configPort,
  editorAPI,
  componentLookup,
  linkHandles,
}: RegisterClickParams) => {
  const unsubscribe = editorAPI.registerDOMEvent({
    when: ({ element }) =>
      element.$$editorRole === inlineComponentRole && element.$$name === componentsName.link,
    eventListener: {
      type: "click",
      listener(event) {
        const { currentTarget } = event;

        if (!(currentTarget && isEditorNode(currentTarget))) {
          throw new Error("CurrentTarget must be an EditorNode.");
        }

        const selectionLink = componentLookup.closestBySelection({
          components: [componentsName.link],
        });

        if (!selectionLink || currentTarget !== selectionLink) {
          return;
        }

        if (configPort.linkMenuSettings.openAt.includes("click")) {
          linkHandles.openLinkMenu(selectionLink);
        }
      },
    },
  });

  return () => {
    unsubscribe();
  };
};

/*
 * On every selection change: opens the link menu of the link containing the selection when configured to open on
 * selection-in, then closes every link menu except the one of the link holding a collapsed caret.
 */
const registerSelectionChange = ({
  configPort,
  editorAPI,
  componentLookup,
  linkHandles,
}: RegisterSelectionChangeParams) => {
  const selection = editorAPI.getEditorSelection();

  const unsubscribe = editorAPI.subscribeEditorEvent({
    type: editorSelectionChangeEventType,
    callback: () => {
      const selectionLink = componentLookup.closestBySelection({
        components: [componentsName.link],
      });

      if (selectionLink && configPort.linkMenuSettings.openAt.includes("selection-in")) {
        linkHandles.openLinkMenu(selectionLink);
      }

      const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

      const range = new EditorRange({
        fromNode: fromText,
        fromOffset,
        toNode: toText,
        toOffset,
      });

      linkHandles.closeLinkMenus({ except: range.isSinglePoint ? selectionLink : null });
    },
  });

  return () => {
    unsubscribe();
  };
};

/*
 * Opens and closes the link menus by the user's interaction: a click on a link or the selection moving into one opens
 * its menu (as configured by the link menu settings), and the selection leaving a link or becoming non-collapsed closes
 * it. Returns a cleanup function.
 */
export const handleLinkMenuTriggers = (params: HandleLinkMenuTriggersParams) => {
  const unsubscribeClick = registerClick(params);
  const unsubscribeSelectionChange = registerSelectionChange(params);

  return () => {
    unsubscribeClick();
    unsubscribeSelectionChange();
  };
};
