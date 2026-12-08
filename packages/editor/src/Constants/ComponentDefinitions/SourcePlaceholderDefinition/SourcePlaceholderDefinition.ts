import { componentsName } from "../../ComponentsName";
import type { SourcePlaceholderDefinition } from "./SourcePlaceholderDefinition-types";

/*
 * The state of every source placeholder's BlockComponent: createSourcePlaceholder builds it with this, and a snapshot's
 * source placeholder must match it
 */
export const sourcePlaceholderDefinition = {
  blockComponent: {
    name: componentsName.sourcePlaceholder,
    content: { type: "custom" },
    editState: "false",
    shouldSelectBeforeRemove: true,
    shouldSelectOnNavigation: true,
  },
} satisfies SourcePlaceholderDefinition;
