import { componentsName } from "../../ComponentsName";
import type { SeparatorDefinition } from "./SeparatorDefinition-types";

/*
 * The state of every separator's BlockComponent: createSeparator builds it with this, and a snapshot's separator must
 * match it
 */
export const separatorDefinition = {
  blockComponent: {
    name: componentsName.separator,
    content: { type: "custom" },
    editState: "false",
    shouldSelectBeforeRemove: true,
    shouldSelectOnNavigation: true,
  },
} satisfies SeparatorDefinition;
