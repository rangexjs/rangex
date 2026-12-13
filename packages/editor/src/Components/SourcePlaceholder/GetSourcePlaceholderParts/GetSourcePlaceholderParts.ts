import { blockComponentLineRole, detachedContextRole } from "@rangex/core";

import type {
  GetSourcePlaceholderPartsParams,
  GetSourcePlaceholderPartsResult,
} from "./GetSourcePlaceholderParts-types";

/*
 * Returns the source placeholder's parts: its line, the BlockComponentLine it's in, its block, the BlockComponent
 * itself, and its detachedContext, the `slot` DetachedContext that must be its first child.
 */
export const getSourcePlaceholderParts = ({
  blockComponent,
}: GetSourcePlaceholderPartsParams): GetSourcePlaceholderPartsResult => {
  const line = blockComponent.$$parentElement;

  if (line?.$$editorRole !== blockComponentLineRole) {
    throw new Error("SourcePlaceholder must be in a BlockComponentLine.");
  }

  const [detachedContext] = blockComponent.$$childNodes;

  if (detachedContext?.$$editorRole !== detachedContextRole) {
    throw new Error("SourcePlaceholder's first child must be the DetachedContext.");
  }

  return {
    line,
    block: blockComponent,
    detachedContext,
  };
};
