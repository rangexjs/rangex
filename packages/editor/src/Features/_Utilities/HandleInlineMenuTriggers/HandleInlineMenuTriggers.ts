import {
  EditorRange,
  editorSelectionChangeEventType,
  type InlineComponent,
  inlineComponentRole,
  isEditorNode,
} from "@rangex/core";

import type { InlineMenuAppearance } from "../HandleInlineMenuAppearance";
import type {
  CloseInlineMenusParams,
  HandleInlineMenuTriggersParams,
  HandleInlineMenuTriggersResult,
} from "./HandleInlineMenuTriggers-types";

/*
 * Opens and closes the inline menus of one kind of inline component by the user's interaction, as each handle's openAt
 * option allows: a click on the component holding the selection, the selection moving into one, or the component being
 * attached after an insertion opens its menu, and the selection leaving it or becoming non-collapsed closes it. A
 * selection change inside the component the collapsed selection was already in doesn't reopen a closed menu. Only one
 * menu of the kind is open at a time. The watcher attaches and detaches the menus. Returns them and a cleanup
 * function.
 */
export const handleInlineMenuTriggers = ({
  editorAPI,
  componentLookup,
  componentName,
}: HandleInlineMenuTriggersParams): HandleInlineMenuTriggersResult => {
  const inlineMenus = new Map<InlineComponent, InlineMenuAppearance>();

  let afterInsertionComponent: InlineComponent | null = null;
  let previousCaretComponent: InlineComponent | null = null;

  const closeInlineMenus = ({ except }: CloseInlineMenusParams) => {
    for (const [component, inlineMenu] of inlineMenus) {
      if (component === except) {
        continue;
      }

      inlineMenu.close();
    }
  };

  const openInlineMenu = (component: InlineComponent) => {
    const inlineMenu = inlineMenus.get(component);

    if (!inlineMenu) {
      return;
    }

    closeInlineMenus({ except: component });

    inlineMenu.open();
  };

  const getSelectionComponent = () => {
    const selectionComponent = componentLookup.closestBySelection({ components: [componentName] });

    return selectionComponent;
  };

  const unsubscribeClick = editorAPI.registerDOMEvent({
    when: ({ element }) =>
      element.$$editorRole === inlineComponentRole && element.$$name === componentName,
    eventListener: {
      type: "click",
      listener(event) {
        const { currentTarget } = event;

        if (!(currentTarget && isEditorNode(currentTarget))) {
          throw new Error("CurrentTarget must be an EditorNode.");
        }

        const selectionComponent = getSelectionComponent();

        if (!selectionComponent || currentTarget !== selectionComponent) {
          return;
        }

        if (inlineMenus.get(selectionComponent)?.opensAt("click")) {
          openInlineMenu(selectionComponent);
        }
      },
    },
  });

  const selection = editorAPI.getEditorSelection();

  const getCaretComponent = () => {
    const { fromText, fromOffset, toText, toOffset } = selection.getBoundaryPoints();

    const range = new EditorRange({
      fromNode: fromText,
      fromOffset,
      toNode: toText,
      toOffset,
    });

    if (!range.isSinglePoint) {
      return null;
    }

    const caretComponent = getSelectionComponent();

    return caretComponent;
  };

  const unsubscribeSelectionChange = editorAPI.subscribeEditorEvent({
    type: editorSelectionChangeEventType,
    callback: () => {
      const caretComponent = getCaretComponent();

      const caretEnteredComponent = caretComponent !== previousCaretComponent;

      previousCaretComponent = caretComponent;

      closeInlineMenus({ except: caretComponent });

      if (
        caretComponent &&
        caretEnteredComponent &&
        inlineMenus.get(caretComponent)?.opensAt("selection-in")
      ) {
        openInlineMenu(caretComponent);
      }
    },
  });

  const openAfterInsertion = (component: InlineComponent) => {
    const inlineMenu = inlineMenus.get(component);

    if (!inlineMenu) {
      afterInsertionComponent = component;

      return;
    }

    if (inlineMenu.opensAt("after-insertion")) {
      openInlineMenu(component);
    }
  };

  const openByShortcut = (component: InlineComponent) => {
    const inlineMenu = inlineMenus.get(component);

    if (!inlineMenu?.opensAt("shortcut")) {
      return false;
    }

    openInlineMenu(component);

    inlineMenu.requestFocus();

    return true;
  };

  const inlineMenuTriggers: HandleInlineMenuTriggersResult = {
    attach(component, inlineMenu) {
      inlineMenus.set(component, inlineMenu);

      if (component !== afterInsertionComponent) {
        return;
      }

      afterInsertionComponent = null;

      if (inlineMenu.opensAt("after-insertion")) {
        openInlineMenu(component);
      }
    },

    detach(component) {
      inlineMenus.delete(component);
    },

    openAfterInsertion,

    openByShortcut,

    cleanup() {
      unsubscribeClick();
      unsubscribeSelectionChange();
    },
  };

  return inlineMenuTriggers;
};
