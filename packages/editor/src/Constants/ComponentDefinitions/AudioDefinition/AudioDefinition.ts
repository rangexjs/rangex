import { componentsName } from "../../ComponentsName";
import type { AudioDefinition } from "./AudioDefinition-types";

/*
 * The state of every audio's BlockComponent: createAudio builds it with this, and a snapshot's audio must match it
 */
export const audioDefinition = {
  blockComponent: {
    name: componentsName.audio,
    content: { type: "custom" },
    editState: "false",
    shouldSelectBeforeRemove: true,
    shouldSelectOnNavigation: true,
  },
} satisfies AudioDefinition;
