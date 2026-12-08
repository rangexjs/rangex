import { componentsName } from "../../ComponentsName";
import type { ImageDefinition } from "./ImageDefinition-types";

/*
 * The state of every image's BlockComponent: createImage builds it with this, and a snapshot's image must match it
 */
export const imageDefinition = {
  blockComponent: {
    name: componentsName.image,
    content: { type: "custom" },
    editState: "false",
    shouldSelectBeforeRemove: true,
    shouldSelectOnNavigation: true,
  },
} satisfies ImageDefinition;
