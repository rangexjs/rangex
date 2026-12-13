import type { BlockComponentLine, ContentLine, EditorAPI, Line } from "@rangex/core";

import type { LineHandlerConfigPort, TurnIntoPlacementOption } from "#adapters/LineHandler";
import type { ComponentsStore } from "#components-store";
import type { BlockComponentPlacement } from "#engine-links";

export type GetCurrentLineFn = () => Line | null;

export type CreateBlockComponentParams = TurnIntoPlacementOption & {
  childNodes?: Line[];
};

export type CreateBlockComponentResult = BlockComponentLine;

export interface WrapContentLineParams {
  blockComponentPlacement: BlockComponentPlacement;
  contentLine: ContentLine;
  turnIntoParams: TurnIntoPlacementOption;
}

export interface ShouldSkipFirstLineParams {
  componentName: string;
  extractedLines: Line[];
}

export type ShouldSkipFirstLineResult = boolean;

export interface ReplaceBlockComponentLineParams {
  editorAPI: EditorAPI;
  blockComponentLine: BlockComponentLine;
  turnIntoParams: TurnIntoPlacementOption;
}

export interface TurnLineIntoParams {
  editorAPI: EditorAPI;
  blockComponentPlacement: BlockComponentPlacement;
  line: Line;
  turnIntoParams: TurnIntoPlacementOption;
}

export interface ValidateTurnIntoPlacementParams {
  componentsStore: ComponentsStore;
  turnIntoParams: TurnIntoPlacementOption;
}

export type ValidateTurnIntoPlacementResult = boolean;

export interface HandleTurnIntoParams {
  componentsStore: ComponentsStore;
  configPort: LineHandlerConfigPort;
  editorAPI: EditorAPI;
  blockComponentPlacement: BlockComponentPlacement;
  getCurrentLine: GetCurrentLineFn;
}
