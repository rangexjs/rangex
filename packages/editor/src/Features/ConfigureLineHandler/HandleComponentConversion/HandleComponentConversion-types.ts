import type { BlockComponentLine, ContentLine, EditorAPI, Line } from "@rangex/core";

import type { ComponentConversionOption, LineHandlerConfigPort } from "#adapters/LineHandler";
import type { ComponentsStore } from "#components-store";
import type { BlockComponentPlacement } from "#engine-links";

export type GetCurrentLineFn = () => Line | null;

export type CreateBlockComponentParams = ComponentConversionOption & {
  childNodes?: Line[];
};

export type CreateBlockComponentResult = BlockComponentLine;

export interface WrapContentLineParams {
  blockComponentPlacement: BlockComponentPlacement;
  contentLine: ContentLine;
  conversionParams: ComponentConversionOption;
}

export interface ShouldSkipFirstLineParams {
  componentName: string;
  extractedLines: Line[];
}

export type ShouldSkipFirstLineResult = boolean;

export interface ReplaceBlockComponentLineParams {
  editorAPI: EditorAPI;
  blockComponentLine: BlockComponentLine;
  conversionParams: ComponentConversionOption;
}

export interface ConvertLineToComponentParams {
  editorAPI: EditorAPI;
  blockComponentPlacement: BlockComponentPlacement;
  line: Line;
  conversionParams: ComponentConversionOption;
}

export interface ValidateComponentConversionParams {
  componentsStore: ComponentsStore;
  conversionParams: ComponentConversionOption;
}

export type ValidateComponentConversionResult = boolean;

export interface HandleComponentConversionParams {
  componentsStore: ComponentsStore;
  configPort: LineHandlerConfigPort;
  editorAPI: EditorAPI;
  blockComponentPlacement: BlockComponentPlacement;
  getCurrentLine: GetCurrentLineFn;
}
