import type { BlockContentLineLocalName } from "@rangex/editor";

import type { IconName } from "#ui";

/*
 * The icon of each text format of a line
 */
export const lineIcons: Record<BlockContentLineLocalName, IconName> = {
  p: "TextT",
  h1: "TextHOne",
  h2: "TextHTwo",
  h3: "TextHThree",
  h4: "TextHFour",
  h5: "TextHFive",
  h6: "TextHSix",
};
