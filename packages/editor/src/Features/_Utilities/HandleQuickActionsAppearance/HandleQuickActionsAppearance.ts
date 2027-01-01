import type { BlockComponent, EditorElement, InlineComponent } from "@rangex/core";

import { createAnchoredOverlayController, createOverlayTrigger } from "#engine-links";
import { createEmitter } from "#utilities";

import type {
  HandleQuickActionsAppearanceParams,
  HandleSuppressionChangeParams,
  ShowQuickActionsParams,
} from "./HandleQuickActionsAppearance-types";

/*
 * Shows the quick actions element, anchored to the component's anchors by the handle's anchor style.
 */
const showQuickActions = <AnchorName extends string>({
  configPort,
  quickActionsController,
  getAnchors,
}: ShowQuickActionsParams<AnchorName>) => {
  const { getAnchorStyle } = configPort.getQuickActionsOptions();

  const anchors = getAnchors();

  quickActionsController.show(anchors, (anchorNames) => {
    const style = getAnchorStyle(anchorNames);

    return { ...style, position: "absolute" };
  });
};

/*
 * Hides the quick actions while they're suppressed, and shows them again once they aren't, if the component is still
 * hovered or tapped.
 */
const handleSuppressionChange = <AnchorName extends string>({
  configPort,
  component,
  quickActionsController,
  overlayTrigger,
  suppression,
  getAnchors,
}: HandleSuppressionChangeParams<AnchorName>) => {
  if (suppression.isSuppressed()) {
    quickActionsController.hide({});

    return;
  }

  const isCurrent = overlayTrigger.getCurrentElement() === component;

  if (!isCurrent) {
    return;
  }

  showQuickActions({ configPort, quickActionsController, getAnchors });
};

/*
 * Creates a handle's quick actions element and shows it, anchored to its component's anchors by the handle's anchor
 * style, while the component or the element is hovered with a mouse, or from a tap on the component until a tap outside
 * both. After a hover, it hides after the handle's hide delay. Positions it absolutely. Stays hidden while `suppression`
 * says so. Binds the handle's quickActionsOpen to it. Returns a cleanup function that hides and removes the element.
 */
export const handleQuickActionsAppearance = <AnchorName extends string>({
  configPort,
  component,
  editorAPI,
  editorStore,
  getAnchors,
  suppression,
}: HandleQuickActionsAppearanceParams<AnchorName>) => {
  const quickActionsElement = configPort.createQuickActionsElement();

  const quickActionsToggleEmitter = createEmitter<() => void>();

  const quickActionsController = createAnchoredOverlayController({
    element: quickActionsElement,
    options: {
      lightDismiss: false,
      closeOnEscape: false,
      onToggle: () => {
        quickActionsToggleEmitter.emit();
      },
    },
  });

  const quickActionsOpenCleanup = configPort.bindQuickActionsOpen({
    compute: () => quickActionsController.isOpen,
    sources: [quickActionsToggleEmitter],
  });

  const overlayTrigger = createOverlayTrigger({
    editorAPI,
    editorStore,
    touchOption: "tap",
    when: (element: EditorElement): element is BlockComponent | InlineComponent =>
      element === component,
    overlays: [quickActionsElement],
    getHideDelayMs: () => {
      const { hideDelayMs } = configPort.getQuickActionsOptions();

      return hideDelayMs;
    },
    onShow() {
      if (suppression?.isSuppressed()) {
        return;
      }

      showQuickActions({ configPort, quickActionsController, getAnchors });
    },
    onHide() {
      quickActionsController.hide({});
    },
  });

  const suppressionCleanup = suppression?.subscribe(() =>
    handleSuppressionChange({
      configPort,
      component,
      quickActionsController,
      overlayTrigger,
      suppression,
      getAnchors,
    }),
  );

  return () => {
    suppressionCleanup?.();
    overlayTrigger.cleanup();
    quickActionsController.hide({});
    quickActionsController.cleanup();
    quickActionsOpenCleanup();
    configPort.removeQuickActionsElement();
  };
};
