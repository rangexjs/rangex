import type { EditorAPI } from "@rangex/core";

import type { ComponentSchema } from "#components/_Utilities";

import type { AdapterFactoryValue } from "../AdapterFactories";
import type { RangeXEditor } from "../RangeXEditor-types";

export interface RegisterAdaptersParams {
  adapters: AdapterFactoryValue[];
  components: ComponentSchema[];
  floatingContainer: HTMLDivElement;
  editor: RangeXEditor;
  editorAPI: EditorAPI;
}

export type RegisterAdaptersResult = () => void;
