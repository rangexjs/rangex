import type { BlockComponent, EditorAPI, ListLocalName } from "@rangex/core";

export interface ChangeListLocalNameParams {
  component: BlockComponent;
  localName: ListLocalName;
  editorAPI: EditorAPI;
}
