import type { Accessor } from "solid-js";

export interface ReactiveSettingsNamespace {
  spellcheck: Accessor<boolean | null>;
  lang: Accessor<string | null>;
}
