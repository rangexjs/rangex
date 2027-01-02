import type { EditorAPI } from "@rangex/core";

import type { ReadOnlyConfigPort } from "#adapters/ReadOnly";

import type { ConfigureFeatureParams } from "../_Utilities";

export interface ConfigureReadOnlyParams extends ConfigureFeatureParams<ReadOnlyConfigPort> {}

export interface SetReadOnlyParams {
  editorAPI: EditorAPI;
  enabled: boolean;
}
