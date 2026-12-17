import type { SettingsNamespace } from "@rangex/editor";

import { createStateAccessor } from "../../_Utilities";
import type { ReactiveSettingsNamespace } from "./Settings-types";

export const Settings = (settingsNamespace: SettingsNamespace): ReactiveSettingsNamespace => {
  const namespace: ReactiveSettingsNamespace = {
    spellcheck: createStateAccessor(settingsNamespace.spellcheck),
    lang: createStateAccessor(settingsNamespace.lang),
  };

  return namespace;
};
