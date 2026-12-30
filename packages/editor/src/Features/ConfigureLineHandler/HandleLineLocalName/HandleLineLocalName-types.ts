import type { BlockContentLineLocalName, ContentLine, EditorAPI } from "@rangex/core";

import type { LineHandlerConfigPort } from "#adapters/LineHandler";

import type { GetCurrentLineFn } from "../HandleLineOverlay";

export interface ReplaceContentLineParams {
  contentLine: ContentLine;
  localName: BlockContentLineLocalName;
}

export interface ChangeLineLocalNameParams {
  editorAPI: EditorAPI;
  contentLine: ContentLine;
  localName: BlockContentLineLocalName;
}

export interface HandleLineLocalNameParams {
  configPort: LineHandlerConfigPort;
  editorAPI: EditorAPI;
  getCurrentLine: GetCurrentLineFn;
}
