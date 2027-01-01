import { type BlockComponent, blockComponentRole } from "@rangex/core";

import { blockWidthAttr } from "#constants";
import { createAnchoredOverlayController, createOverlayTrigger } from "#engine-links";

import { getBlockAlign } from "../BlockAlign";
import type { HandleBlockResizeAppearanceParams } from "./HandleBlockResizeAppearance-types";

const MIN_CONTAINER_WIDTH = 300;

interface CalcFlexBasisParams {
  blockComponent: BlockComponent;
  deltaPx: number;
  handleSide: "left" | "right";
  dragStartWidth: number;
}

const calcFlexBasis = ({
  blockComponent,
  deltaPx,
  handleSide,
  dragStartWidth,
}: CalcFlexBasisParams): number => {
  const { $$parentElement } = blockComponent;

  if (!$$parentElement) {
    throw new Error("ParentElement not supposed to be null.");
  }

  const align = getBlockAlign({ blockComponentLine: $$parentElement });

  const isSameCorner =
    (align === "left" && handleSide === "left") || (align === "right" && handleSide === "right");

  if (isSameCorner) {
    const numFlexBasis = dragStartWidth + deltaPx;
    const normalizedFlexBasis = Math.max(MIN_CONTAINER_WIDTH, numFlexBasis);

    return Math.round(normalizedFlexBasis);
  }

  const isOppositeCorner =
    (align === "left" && handleSide === "right") || (align === "right" && handleSide === "left");

  if (isOppositeCorner || align === "center") {
    const rect = blockComponent.getBoundingClientRect();
    const numFlexBasis = rect.width + deltaPx;
    const normalizedFlexBasis = Math.max(MIN_CONTAINER_WIDTH, numFlexBasis);

    return Math.round(normalizedFlexBasis);
  }

  throw new Error("Missing condition");
};

/*
 * Shows a block's resize handles while it's hovered with a mouse or once it's tapped, and drives the actual resize
 * by setting the block's width attribute (its flex basis, see BlockComponentLine.css) as resize move/end events fire.
 * On resize end, a width wider than the block can grow is removed, so it falls back to the full width.
 */
export const handleBlockResizeAppearance = <AnchorName extends string>({
  blockResize,
  editorAPI,
  editorStore,
  componentName,
  getAnchors,
}: HandleBlockResizeAppearanceParams<AnchorName>) => {
  let dragStartWidth: number | null = null;

  const anchorController = createAnchoredOverlayController({
    element: blockResize.element,
    options: {
      lightDismiss: false,
      closeOnEscape: false,
    },
  });

  const { getCurrentElement, cleanup: overlayTriggerCleanup } = createOverlayTrigger({
    editorAPI,
    editorStore,
    touchOption: "tap",
    when: (element): element is BlockComponent =>
      element.$$editorRole === blockComponentRole && element.$$name === componentName,
    overlays: [blockResize.element],
    getHideDelayMs: () => {
      const { hideDelayMs } = blockResize.getBlockResizeOptions();

      return hideDelayMs;
    },
    onShow({ element }) {
      const anchors = getAnchors(element);
      const { getAnchorStyle } = blockResize.getBlockResizeOptions();

      anchorController.show(anchors, (anchorNames) => {
        const style = getAnchorStyle(anchorNames);

        return { ...style, position: "absolute" };
      });
    },
    onHide() {
      anchorController.hide({});
    },
  });

  const unsubscribeResizeMove = blockResize.onResizeMove(({ deltaPx, side }) => {
    const currentBlock = getCurrentElement();

    if (!currentBlock) {
      return;
    }

    dragStartWidth ??= currentBlock.getBoundingClientRect().width;

    const flexBasis = calcFlexBasis({
      blockComponent: currentBlock,
      deltaPx,
      handleSide: side,
      dragStartWidth,
    });

    currentBlock.$$setAttribute(blockWidthAttr.name, `${flexBasis}`);
  });

  const unsubscribeResizeEnd = blockResize.onResizeEnd(() => {
    dragStartWidth = null;

    const currentBlock = getCurrentElement();

    if (!currentBlock?.isConnected) {
      return;
    }

    const blockWidth = currentBlock.getAttribute(blockWidthAttr.name);

    if (blockWidth !== null && Number(blockWidth) > currentBlock.offsetWidth) {
      currentBlock.$$removeAttribute(blockWidthAttr.name);
    }

    const snapshotTimeline = editorAPI.getSnapshotTimeline();

    snapshotTimeline.syncCurrentSnapshotSelection();
    snapshotTimeline.registerSnapshotBoundary();
  });

  return () => {
    overlayTriggerCleanup();
    unsubscribeResizeMove();
    unsubscribeResizeEnd();
    anchorController.cleanup();
  };
};
