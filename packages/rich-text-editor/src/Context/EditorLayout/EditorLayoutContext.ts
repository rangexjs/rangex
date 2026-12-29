import { createContext } from "solid-js";

/*
 * The elements of the editor's fixed parts. They throw until the editor is mounted.
 */
export interface EditorLayout {
  editorContainer: () => HTMLElement;
}

export const EditorLayoutContext = createContext<EditorLayout>();
