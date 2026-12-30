import type { EditorAPI, Line } from "@rangex/core";

import type { LineHandlerConfigPort } from "#adapters/LineHandler";

import type { GetCurrentLineFn } from "../HandleLineOverlay-types";

export interface IsPointInsideElementParams {
  editorAPI: EditorAPI;
  element: Element;
  clientX: number;
  clientY: number;
}

export type IsPointInsideElementResult = boolean;

export interface HandleLineHoverParams {
  configPort: LineHandlerConfigPort;
  editorAPI: EditorAPI;
  getCurrentLine: GetCurrentLineFn;
  show(line: Line): void;
  hide(): void;
}

export interface HandleLineHoverResult {
  reset(): void;
  cleanup(): void;
}
