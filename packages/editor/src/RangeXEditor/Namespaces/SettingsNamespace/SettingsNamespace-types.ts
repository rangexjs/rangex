import type { EditorAPI } from "@rangex/core";

export interface EditorSettings {
  spellcheck: boolean | null;
  lang: string | null;
}

export interface UpdateSettingsParams extends Partial<EditorSettings> {}

export type OnSpellcheckUpdateCallbackFn = (spellcheck: boolean | null) => void;

export type OnLangUpdateCallbackFn = (lang: string | null) => void;

export interface SettingsNamespace {
  readonly spellcheck: boolean | null;
  readonly lang: string | null;
  onSpellcheckUpdate(callback: OnSpellcheckUpdateCallbackFn): () => void;
  onLangUpdate(callback: OnLangUpdateCallbackFn): () => void;
  update(params: UpdateSettingsParams): void;
}

export interface CreateSettingsNamespaceParams {
  editorAPI: EditorAPI;
  initialSettings: UpdateSettingsParams;
}

export interface SetHostAttrParams {
  host: HTMLElement;
  attrName: string;
  value: string | null;
}
