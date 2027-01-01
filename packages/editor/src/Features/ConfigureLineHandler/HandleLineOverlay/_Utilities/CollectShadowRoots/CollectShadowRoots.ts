import type {
  CollectShadowRootsParams,
  CollectShadowRootsResult,
} from "./CollectShadowRoots-types";

/*
 * Collects ShadowRoots upwards from editorAPI's ShadowRoot.
 */
export const collectShadowRoots = ({
  editorAPI,
}: CollectShadowRootsParams): CollectShadowRootsResult => {
  const shadowRoots: ShadowRoot[] = [];

  let current = editorAPI.shadowRoot;

  while (true) {
    shadowRoots.push(current);

    const root = current.host.getRootNode();

    if (root instanceof ShadowRoot) {
      current = root;
      continue;
    }

    break;
  }

  return shadowRoots;
};
