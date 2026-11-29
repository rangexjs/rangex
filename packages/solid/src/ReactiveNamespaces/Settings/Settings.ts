import type { SettingsNamespace } from "@rangex/editor";
import { createSignal, onCleanup } from "solid-js";

import type { ReactiveSettingsNamespace } from "./Settings-types";

export const Settings = (settingsNamespace: SettingsNamespace): ReactiveSettingsNamespace => {
  const [spellcheck, setSpellcheck] = createSignal(settingsNamespace.spellcheck);
  const [lang, setLang] = createSignal(settingsNamespace.lang);

  onCleanup(settingsNamespace.onSpellcheckUpdate(setSpellcheck));
  onCleanup(settingsNamespace.onLangUpdate(setLang));

  const namespace: ReactiveSettingsNamespace = {
    spellcheck,
    lang,
  };

  return namespace;
};
