import type { BlockComponent } from "@rangex/core";

import { getVideoParts, videoAttrsShape } from "#components/Video";
import { componentsName } from "#constants";
import { watchComponents } from "#engine-links";

import {
  handleActiveSource,
  handleBlockAlignState,
  handleCaptionState,
  handleDOMAttrs,
  handleLineRemove,
  handleQuickActionsAppearance,
  handleSwapToSourcePlaceholder,
  handleTouchFocus,
} from "../../_Utilities";
import type { WatchVideoHandlesParams, WatchVideoHandlesResult } from "./WatchVideoHandles-types";

/*
 * Gives every video in the RootEditable a handle while it's there: binds its attributes, alignment and caption to the
 * video, wires its swap and removal, and creates its quick actions element, shown while the video or the element is
 * hovered. All of them are removed when the video leaves. Returns a cleanup function.
 */
export const watchVideoHandles = ({
  configPort,
  editorAPI,
  editorStore,
  componentsStore,
  blockComponentPlacement,
  attrValidators,
}: WatchVideoHandlesParams): WatchVideoHandlesResult => {
  const videoCleanups = new Map<BlockComponent, () => void>();

  const attachVideo = (component: BlockComponent) => {
    const configHandle = configPort.createHandle(component);

    const domAttrsCleanup = handleDOMAttrs({
      configPort: configHandle,
      component,
      editorAPI,
      componentAttrsShape: videoAttrsShape,
      componentAttrValidators: attrValidators,
      resolveElements: (blockComponent) => {
        const { line, block, video } = getVideoParts({ blockComponent });

        return { line, block, video };
      },
    });

    const alignCleanup = handleBlockAlignState({
      configPort: configHandle,
      component,
      editorAPI,
    });

    const captionCleanup = handleCaptionState({
      configPort: configHandle,
      component,
      editorAPI,
      localName: "video",
    });

    const swapCleanup = handleSwapToSourcePlaceholder({
      configPort: configHandle,
      component,
      editorAPI,
      componentsStore,
      blockComponentPlacement,
    });

    const removeCleanup = handleLineRemove({
      port: configHandle,
      editorAPI,
      getCurrentLine: () => {
        const line = component.$$parentElement;

        return line;
      },
    });

    const quickActionsCleanup = handleQuickActionsAppearance({
      configPort: configHandle,
      component,
      editorAPI,
      editorStore,
      getAnchors: () => {
        const parts = getVideoParts({ blockComponent: component });

        return parts;
      },
    });

    const activeSourceCleanup = handleActiveSource({
      configPort: configHandle,
      component,
      editorAPI,
    });

    const touchFocusCleanup = handleTouchFocus({ component, editorAPI });

    videoCleanups.set(component, () => {
      touchFocusCleanup();
      activeSourceCleanup();
      quickActionsCleanup();
      removeCleanup();
      swapCleanup();
      captionCleanup();
      alignCleanup();
      domAttrsCleanup();
    });
  };

  const detachVideo = (component: BlockComponent) => {
    const videoCleanup = videoCleanups.get(component);

    if (!videoCleanup) {
      throw new Error("Video isn't tracked.");
    }

    videoCleanup();
    videoCleanups.delete(component);
  };

  const watchCleanup = watchComponents({
    editorAPI,
    componentName: componentsName.video,
    onAttach: (component) => {
      attachVideo(component);
    },
    onDetach: (component) => {
      detachVideo(component);
    },
  });

  return () => {
    watchCleanup();
  };
};
