import { createStateEmitter } from "#utilities";

import type {
  CreateSettingsNamespaceParams,
  SetHostAttrParams,
  SettingsNamespace,
} from "./SettingsNamespace-types";

const setHostAttr = ({ host, attrName, value }: SetHostAttrParams) => {
  if (value === null) {
    host.removeAttribute(attrName);
    return;
  }

  host.setAttribute(attrName, value);
};

/*
 * Reads and changes the editor's settings, and subscribes to their updates. They aren't part of the document: a
 * snapshot doesn't store them, loading one keeps them, and changing them isn't an undo step. They're set as attributes
 * on the editor's host, which the content inherits. null leaves the attribute unset, so the content inherits it from
 * the page instead.
 */
export const createSettingsNamespace = ({
  editorAPI,
  initialSettings,
}: CreateSettingsNamespaceParams): SettingsNamespace => {
  const { host } = editorAPI;

  // States
  const spellcheckState = createStateEmitter<boolean | null>(null);
  const langState = createStateEmitter<string | null>(null);

  const settingsNamespace: SettingsNamespace = {
    get spellcheck() {
      const spellcheck = spellcheckState.get();

      return spellcheck;
    },

    get lang() {
      const lang = langState.get();

      return lang;
    },

    onSpellcheckUpdate(callback) {
      const unsubscribe = spellcheckState.subscribe(callback);

      return unsubscribe;
    },

    onLangUpdate(callback) {
      const unsubscribe = langState.subscribe(callback);

      return unsubscribe;
    },

    setSpellcheck(spellcheck) {
      const value = spellcheck === null ? null : `${spellcheck}`;

      setHostAttr({ host, attrName: "spellcheck", value });

      spellcheckState.set(spellcheck);
    },

    setLang(lang) {
      setHostAttr({ host, attrName: "lang", value: lang });

      langState.set(lang);
    },
  };

  const { spellcheck = null, lang = null } = initialSettings;

  settingsNamespace.setSpellcheck(spellcheck);
  settingsNamespace.setLang(lang);

  return settingsNamespace;
};
