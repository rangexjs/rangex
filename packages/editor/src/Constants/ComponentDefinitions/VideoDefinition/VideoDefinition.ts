import { componentsName } from "../../ComponentsName";
import type { VideoDefinition } from "./VideoDefinition-types";

/*
 * The state of every video's BlockComponent: createVideo builds it with this, and a snapshot's video must match it
 */
export const videoDefinition = {
  blockComponent: {
    name: componentsName.video,
    content: { type: "custom" },
    editState: "false",
    shouldSelectBeforeRemove: true,
    shouldSelectOnNavigation: true,
  },
} satisfies VideoDefinition;
