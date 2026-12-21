import type { BlockComponent, EditorElement, InlineComponent } from "@rangex/core";

import { createAnchoredOverlayController, createHoverOverlayTrigger } from "#engine-links";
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
 * hovered.
 */
const handleSuppressionChange = <AnchorName extends string>({
  configPort,
  component,
  quickActionsController,
  hoverOverlayTrigger,
  suppression,
  getAnchors,
}: HandleSuppressionChangeParams<AnchorName>) => {
  if (suppression.isSuppressed()) {
    quickActionsController.hide({});

    return;
  }

  const isHovered = hoverOverlayTrigger.getCurrentElement() === component;

  if (!isHovered) {
    return;
  }

  showQuickActions({ configPort, quickActionsController, getAnchors });
};

/*
 * Creates a handle's quick actions element and shows it, anchored to its component's anchors by the handle's anchor
 * style, while the component or the element is hovered, and hides it after the handle's hide delay. Positions it
 * absolutely. Stays hidden while `suppression` says so. Binds the handle's quickActionsOpen to it. Returns a cleanup
 * function that hides and removes the element.
 */
export const handleQuickActionsAppearance = <AnchorName extends string>({
  configPort,
  component,
  editorAPI,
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

  const hoverOverlayTrigger = createHoverOverlayTrigger({
    editorAPI,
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
    onClose() {
      quickActionsController.hide({});
    },
  });

  const suppressionCleanup = suppression?.subscribe(() =>
    handleSuppressionChange({
      configPort,
      component,
      quickActionsController,
      hoverOverlayTrigger,
      suppression,
      getAnchors,
    }),
  );

  return () => {
    suppressionCleanup?.();
    hoverOverlayTrigger.cleanup();
    quickActionsController.hide({});
    quickActionsController.cleanup();
    quickActionsOpenCleanup();
    configPort.removeQuickActionsElement();
  };
};
