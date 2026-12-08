import type { EditorAPI } from "@rangex/core";

export interface EditorSettings {
  spellcheck: boolean | null;
  lang: string | null;
}

export interface InitialEditorSettings extends Partial<EditorSettings> {}

export type OnSpellcheckUpdateCallbackFn = (spellcheck: boolean | null) => void;

export type OnLangUpdateCallbackFn = (lang: string | null) => void;

export interface SettingsNamespace {
  readonly spellcheck: boolean | null;
  readonly lang: string | null;
  onSpellcheckUpdate(callback: OnSpellcheckUpdateCallbackFn): () => void;
  onLangUpdate(callback: OnLangUpdateCallbackFn): () => void;
  setSpellcheck(spellcheck: boolean | null): void;
  setLang(lang: string | null): void;
}

export interface CreateSettingsNamespaceParams {
  editorAPI: EditorAPI;
  initialSettings: InitialEditorSettings;
}

export interface SetHostAttrParams {
  host: HTMLElement;
  attrName: string;
  value: string | null;
}
