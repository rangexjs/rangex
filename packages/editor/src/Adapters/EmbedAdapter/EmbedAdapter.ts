import type { BlockComponent } from "@rangex/core";

import type { EmbedAttrsShape } from "#components/Embed";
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
  CreateEmbedAdapterParams,
  CreateEmbedAdapterResult,
  EmbedConfigPort,
  EmbedConfigPortProps,
  EmbedPublicPort,
  EmbedPublicPortProps,
} from "./EmbedAdapter-types";

export const createEmbedAdapter = (
  ...params: CreateEmbedAdapterParams
): CreateEmbedAdapterResult => {
  const [
    { captionPlaceholder = defaultCaptionPlaceholder },
    { adapterBus, componentsStore, floatingContainer },
  ] = params;

  adapterBus.registerAdapter("embed");

  const { attrValidators: embedAttrValidators } = componentsStore.get(componentsName.embed);

  const blockResize = createBlockResize({ floatingContainer, xPos: 16 });

  const captionPort = createCaptionPort();
  const blockAlignPort = createBlockAlignPort();
  const currentComponentPort = createCurrentComponentPort<BlockComponent>();
  const domAttrsPort = createDOMAttrsPort<EmbedAttrsShape>();
  const swapToSourcePlaceholderPort = createSwapToSourcePlaceholderPort({
    adapterBus,
  });
  const quickActionsPort = createQuickActionsPort({ floatingContainer });

  const configPort: EmbedConfigPort = extendObjectProperties(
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
        return embedAttrValidators;
      },

      get quickActions() {
        return quickActionsPort.configPort;
      },

      onSourceResolve(callback) {
        const cleanup = adapterBus.onSourceResolve(callback);
        return () => cleanup();
      },
    } satisfies EmbedConfigPortProps,
  );

  const publicPort: EmbedPublicPort = extendObjectProperties(
    captionPort.publicPort,
    blockAlignPort.publicPort,
    currentComponentPort.publicPort,
    domAttrsPort.publicPort,
    swapToSourcePlaceholderPort.publicPort,
    {
      get quickActions() {
        return quickActionsPort.publicPort;
      },
    } satisfies EmbedPublicPortProps,
  );

  return { configPort, publicPort };
};
