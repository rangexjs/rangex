import type { BlockComponent } from "@rangex/core";

import type { VideoAttrsShape } from "#components/Video";
import { componentsName } from "#constants";
import { extendObjectProperties } from "#utilities";

import {
  createBlockAlignPort,
  createBlockResize,
  createCaptionPort,
  createCurrentComponentPort,
  createDOMAttrsPort,
  createQuickActionsPort,
  createSwapToSourcePlaceholderPort,
  defaultCaptionPlaceholder,
} from "../_Utilities";
import type {
  CreateVideoAdapterParams,
  CreateVideoAdapterResult,
  VideoConfigPort,
  VideoConfigPortProps,
  VideoPublicPort,
  VideoPublicPortProps,
} from "./VideoAdapter-types";

export const createVideoAdapter = (
  ...params: CreateVideoAdapterParams
): CreateVideoAdapterResult => {
  const [
    { captionPlaceholder = defaultCaptionPlaceholder },
    { adapterBus, componentsStore, floatingContainer },
  ] = params;

  adapterBus.registerAdapter("video");

  const { attrValidators: videoAttrValidators } = componentsStore.get(componentsName.video);

  const blockResize = createBlockResize({ floatingContainer, xPos: 16 });

  const captionPort = createCaptionPort();
  const blockAlignPort = createBlockAlignPort();
  const currentComponentPort = createCurrentComponentPort<BlockComponent>();
  const domAttrsPort = createDOMAttrsPort<VideoAttrsShape>();
  const swapToSourcePlaceholderPort = createSwapToSourcePlaceholderPort({
    adapterBus,
  });
  const quickActionsPort = createQuickActionsPort({ floatingContainer });

  const configPort: VideoConfigPort = extendObjectProperties(
    captionPort.configPort,
    blockAlignPort.configPort,
    currentComponentPort.configPort,
    domAttrsPort.configPort,
    swapToSourcePlaceholderPort.configPort,
    {
      get blockResize() {
        return blockResize;
      },

      get captionPlaceholder() {
        return captionPlaceholder;
      },

      get attrValidators() {
        return videoAttrValidators;
      },

      get quickActions() {
        return quickActionsPort.configPort;
      },

      onSourceResolve(callback) {
        const cleanup = adapterBus.onSourceResolve(callback);
        return () => cleanup();
      },
    } satisfies VideoConfigPortProps,
  );

  const publicPort: VideoPublicPort = extendObjectProperties(
    captionPort.publicPort,
    blockAlignPort.publicPort,
    currentComponentPort.publicPort,
    domAttrsPort.publicPort,
    swapToSourcePlaceholderPort.publicPort,
    {
      get quickActions() {
        return quickActionsPort.publicPort;
      },
    } satisfies VideoPublicPortProps,
  );

  return { configPort, publicPort };
};
