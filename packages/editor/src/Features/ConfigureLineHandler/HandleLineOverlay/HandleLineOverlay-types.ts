import type { EditorAPI, Line } from "@rangex/core";

import type { LineHandlerConfigPort } from "#adapters/LineHandler";

export type GetCurrentLineFn = () => Line | null;

export type OnLineChangeFn = (line: Line | null) => void;

export interface HandleLineOverlayParams {
  configPort: LineHandlerConfigPort;
  editorAPI: EditorAPI;
  onLineChange: OnLineChangeFn;
}

export interface HandleLineOverlayResult {
  getCurrentLine: GetCurrentLineFn;
  cleanup(): void;
}
