import type { EditorAPI, EditorText } from "@rangex/core";

import type { CaretMenuConfigPort } from "#adapters";
import type { EditorStore } from "#editor-store";

export interface GetCaretMenuQueryParams {
  editorAPI: EditorAPI;
  fromText: EditorText;
  fromOffset: number;
}

export type GetCaretMenuQueryResult = {
  toText: EditorText;
  toOffset: number;
  query: string;
} | null;

export type GetCaretMenuQueryFn = (params: GetCaretMenuQueryParams) => GetCaretMenuQueryResult;

export interface HandleCaretMenuAppearanceParams {
  port: CaretMenuConfigPort;
  editorAPI: EditorAPI;
  editorStore: EditorStore;
  getQuery: GetCaretMenuQueryFn;
}
