import { createDerivedState, createEmitter, createWritableState } from "#utilities";

import type {
  CreateSettingsNamespaceParams,
  ReadSpellcheckParams,
  ReadSpellcheckResult,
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
 * The host's spellcheck attribute as a boolean, or null when it's unset.
 */
const readSpellcheck = ({ host }: ReadSpellcheckParams): ReadSpellcheckResult => {
  const value = host.getAttribute("spellcheck");

  if (value === null) {
    return null;
  }

  const spellcheck = value === "true";

  return spellcheck;
};

/*
 * Reads and changes the editor's settings as states. They aren't part of the document: a snapshot doesn't store them,
 * loading one keeps them, and changing them isn't an undo step. They're set as attributes on the editor's host, which
 * the content inherits, and read back from there. null leaves the attribute unset, so the content inherits it from the
 * page instead.
 */
export const createSettingsNamespace = ({
  editorAPI,
  initialSettings,
  scheduler,
}: CreateSettingsNamespaceParams): SettingsNamespace => {
  const { host } = editorAPI;

  const spellcheckChangeEmitter = createEmitter<() => void>();
  const langChangeEmitter = createEmitter<() => void>();

  // States
  const spellcheckState = createDerivedState<boolean | null>({ initialState: null, scheduler });
  const langState = createDerivedState<string | null>({ initialState: null, scheduler });

  spellcheckState.bind({
    compute: () => {
      const spellcheck = readSpellcheck({ host });

      return spellcheck;
    },
    sources: [spellcheckChangeEmitter],
  });

  langState.bind({
    compute: () => host.getAttribute("lang"),
    sources: [langChangeEmitter],
  });

  const spellcheck = createWritableState({
    state: spellcheckState,
    set: (value) => {
      const attrValue = value === null ? null : `${value}`;

      setHostAttr({ host, attrName: "spellcheck", value: attrValue });

      spellcheckChangeEmitter.emit();
    },
  });

  const lang = createWritableState({
    state: langState,
    set: (value) => {
      setHostAttr({ host, attrName: "lang", value });

      langChangeEmitter.emit();
    },
  });

  const settingsNamespace: SettingsNamespace = {
    get spellcheck() {
      return spellcheck;
    },

    get lang() {
      return lang;
    },
  };

  const { spellcheck: initialSpellcheck = null, lang: initialLang = null } = initialSettings;

  spellcheck.set(initialSpellcheck);
  lang.set(initialLang);

  return settingsNamespace;
};
