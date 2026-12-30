import type { EditorAPI, Line } from "@rangex/core";

export interface FindLineAtPointParams {
  editorAPI: EditorAPI;
  clientX: number;
  clientY: number;
}

export type FindLineAtPointResult = Line | null;
