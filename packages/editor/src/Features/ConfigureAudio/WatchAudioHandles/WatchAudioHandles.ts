import type { BlockComponent } from "@rangex/core";

import { audioAttrsShape, getAudioParts } from "#components/Audio";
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
import type { WatchAudioHandlesParams, WatchAudioHandlesResult } from "./WatchAudioHandles-types";

/*
 * Gives every audio in the RootEditable a handle while it's there: binds its attributes, alignment and caption to the
 * audio, wires its swap and removal, and creates its quick actions element, shown while the audio or the element is
 * hovered. All of them are removed when the audio leaves. Returns a cleanup function.
 */
export const watchAudioHandles = ({
  configPort,
  editorAPI,
  editorStore,
  componentsStore,
  blockComponentPlacement,
  attrValidators,
}: WatchAudioHandlesParams): WatchAudioHandlesResult => {
  const audioCleanups = new Map<BlockComponent, () => void>();

  const attachAudio = (component: BlockComponent) => {
    const configHandle = configPort.createHandle(component);

    const domAttrsCleanup = handleDOMAttrs({
      configPort: configHandle,
      component,
      editorAPI,
      componentAttrsShape: audioAttrsShape,
      componentAttrValidators: attrValidators,
      resolveElements: (blockComponent) => {
        const { line, block, audio } = getAudioParts({ blockComponent });

        return { line, block, audio };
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
      localName: "audio",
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
        const parts = getAudioParts({ blockComponent: component });

        return parts;
      },
    });

    const activeSourceCleanup = handleActiveSource({
      configPort: configHandle,
      component,
      editorAPI,
    });

    const touchFocusCleanup = handleTouchFocus({ component, editorAPI });

    audioCleanups.set(component, () => {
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

  const detachAudio = (component: BlockComponent) => {
    const audioCleanup = audioCleanups.get(component);

    if (!audioCleanup) {
      throw new Error("Audio isn't tracked.");
    }

    audioCleanup();
    audioCleanups.delete(component);
  };

  const watchCleanup = watchComponents({
    editorAPI,
    componentName: componentsName.audio,
    onAttach: (component) => {
      attachAudio(component);
    },
    onDetach: (component) => {
      detachAudio(component);
    },
  });

  return () => {
    watchCleanup();
  };
};
