import type { ComponentsStore } from "#components-store";
import type { BlockComponentName } from "#constants";

export interface HasComponentsParams {
  componentsStore: ComponentsStore;
  allowedComponents: BlockComponentName[];
}

export type HasComponentsResult = boolean;
