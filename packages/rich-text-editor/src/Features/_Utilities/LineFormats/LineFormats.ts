import type { BlockContentLineLocalName } from "@rangex/editor";

import type { IconName } from "#ui";

import { lineIcons } from "../LineIcons";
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
  { localName: "p", label: lineLabels.p, icon: lineIcons.p },
  { localName: "h1", label: lineLabels.h1, icon: lineIcons.h1 },
  { localName: "h2", label: lineLabels.h2, icon: lineIcons.h2 },
  { localName: "h3", label: lineLabels.h3, icon: lineIcons.h3 },
  { localName: "h4", label: lineLabels.h4, icon: lineIcons.h4 },
];
