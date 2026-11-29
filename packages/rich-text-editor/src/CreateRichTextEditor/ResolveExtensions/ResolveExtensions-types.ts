import type { AdapterFactoryValue } from "@rangex/editor";

import type { UIOptions } from "#context";
import type { Extension, ExtensionComponents } from "#extensions";

export interface ResolveExtensionsParams {
  extensions: Extension[];
}

export interface ResolveExtensionsResult {
  adapters: AdapterFactoryValue[];
  components: ExtensionComponents;
  uiOptions: UIOptions;
}
