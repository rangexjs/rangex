import type { EditorAPI, Line } from "@rangex/core";

import type { LineHandlerConfigPort } from "#adapters/LineHandler";

import type { GetCurrentLineFn } from "../HandleLineOverlay-types";

export interface HandleLineTapParams {
  configPort: LineHandlerConfigPort;
  editorAPI: EditorAPI;
  getCurrentLine: GetCurrentLineFn;
  show(line: Line): void;
  hide(): void;
}
