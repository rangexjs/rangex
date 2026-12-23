import type { BlockContentLineLocalName, Line } from "@rangex/core";

export interface CanSetLineLocalNameParams {
  line: Line;
  localName: BlockContentLineLocalName;
}

export type CanSetLineLocalNameResult = boolean;
