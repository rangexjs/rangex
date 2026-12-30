import type { BlockComponentLine, Line } from "@rangex/core";

import type {
  ComponentAvailability,
  LineHandlerConfigPort,
  LineLocalNameAvailability,
  LineName,
} from "#adapters/LineHandler";
import type { BlockComponentName } from "#constants";
import type { EditorStore } from "#editor-store";
import type { BlockComponentPlacement } from "#engine-links";
import type { DerivedStateSource } from "#utilities";

import type { GetCurrentLineFn } from "../HandleLineOverlay";

export interface IsAllowedAtLineParams {
  blockComponentPlacement: BlockComponentPlacement;
  line: Line;
  name: BlockComponentName;
}

export type IsAllowedAtLineResult = boolean;

export interface GetLineBlockComponentNameParams {
  blockComponentLine: BlockComponentLine;
}

export type GetLineBlockComponentNameResult = BlockComponentName;

export interface ComputeLineNameParams {
  line: Line | null;
}

export type ComputeLineNameResult = LineName | null;

export interface ComputeComponentAvailabilityParams {
  blockComponentPlacement: BlockComponentPlacement;
  line: Line | null;
}

export type ComputeComponentAvailabilityResult = ComponentAvailability;

export interface ComputeLineLocalNameAvailabilityParams {
  line: Line | null;
}

export type ComputeLineLocalNameAvailabilityResult = LineLocalNameAvailability;

export interface ComputeCanUnwrapParams {
  line: Line | null;
}

export type ComputeCanUnwrapResult = boolean;

export interface HandleDragMenuStateParams {
  configPort: LineHandlerConfigPort;
  blockComponentPlacement: BlockComponentPlacement;
  editorStore: EditorStore;
  getCurrentLine: GetCurrentLineFn;
  lineChange: DerivedStateSource;
}
