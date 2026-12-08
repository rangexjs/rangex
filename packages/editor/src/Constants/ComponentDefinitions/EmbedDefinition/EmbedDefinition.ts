import { componentsName } from "../../ComponentsName";
import type { EmbedDefinition } from "./EmbedDefinition-types";

/*
 * The state of every embed's BlockComponent: createEmbed builds it with this, and a snapshot's embed must match it
 */
export const embedDefinition = {
  blockComponent: {
    name: componentsName.embed,
    content: { type: "custom" },
    editState: "false",
    shouldSelectBeforeRemove: true,
    shouldSelectOnNavigation: true,
  },
} satisfies EmbedDefinition;
