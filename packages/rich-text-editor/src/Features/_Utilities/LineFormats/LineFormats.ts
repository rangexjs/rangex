import type { BlockContentLineLocalName } from "@rangex/editor";

import type { IconName } from "#ui";

import { lineLabels } from "../LineLabels";

export interface LineFormat {
  localName: BlockContentLineLocalName;
  label: string;
  icon: IconName;
}

/*
 * The formats the UI offers for a line. A document can still contain the other headings
 */
export const lineFormats: LineFormat[] = [
  { localName: "p", label: lineLabels.p, icon: "Paragraph" },
  { localName: "h1", label: lineLabels.h1, icon: "TextHOne" },
  { localName: "h2", label: lineLabels.h2, icon: "TextHTwo" },
  { localName: "h3", label: lineLabels.h3, icon: "TextHThree" },
  { localName: "h4", label: lineLabels.h4, icon: "TextHFour" },
];
