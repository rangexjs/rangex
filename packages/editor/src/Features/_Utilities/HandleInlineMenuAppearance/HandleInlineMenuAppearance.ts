import { createPopoverOverlayController } from "#engine-links";
import { createEmitter } from "#utilities";

import type {
  HandleInlineMenuAppearanceParams,
  HandleInlineMenuAppearanceResult,
} from "./HandleInlineMenuAppearance-types";

/*
 * Creates a handle's inline menu element and the popover that shows it, anchored to its component's anchors by the
 * handle's anchor style and positioned fixed. It closes on a click outside or Escape, which refocuses the editor. Binds
 * the handle's inlineMenuOpen to it. Returns open/close, a request to the consumer to focus the menu, whether the
 * handle's options open it at a trigger, and a cleanup function that hides and removes the element.
 */
export const handleInlineMenuAppearance = <AnchorName extends string>({
  configPort,
  editorAPI,
  getAnchors,
}: HandleInlineMenuAppearanceParams<AnchorName>): HandleInlineMenuAppearanceResult => {
  const inlineMenuElement = configPort.createInlineMenuElement();

  const inlineMenuToggleEmitter = createEmitter<() => void>();

  const inlineMenuController = createPopoverOverlayController({
    element: inlineMenuElement,
    options: {
      lightDismiss: true,
      closeOnEscape: true,
      onToggle: () => {
        inlineMenuToggleEmitter.emit();
      },
      onEscape: () => {
        editorAPI.focus();
      },
    },
  });

  const inlineMenuOpenCleanup = configPort.bindInlineMenuOpen({
    compute: () => inlineMenuController.isOpen,
    sources: [inlineMenuToggleEmitter],
  });

  const inlineMenuAppearance: HandleInlineMenuAppearanceResult = {
    opensAt(trigger) {
      const { openAt } = configPort.getInlineMenuOptions();

      const opens = openAt.includes(trigger);

      return opens;
    },

    open() {
      const { getAnchorStyle } = configPort.getInlineMenuOptions();

      const componentAnchors = getAnchors();

      inlineMenuController.show(componentAnchors, (anchorNames) => {
        const style = getAnchorStyle(anchorNames);

        return { ...style, position: "fixed" };
      });
    },

    close() {
      inlineMenuController.hide({});
    },

    requestFocus() {
      configPort.requestInlineMenuFocus();
    },

    cleanup() {
      inlineMenuController.hide({});
      inlineMenuController.cleanup();
      inlineMenuOpenCleanup();
      configPort.removeInlineMenuElement();
    },
  };

  return inlineMenuAppearance;
};
