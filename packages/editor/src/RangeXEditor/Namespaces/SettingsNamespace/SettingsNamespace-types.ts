import type { EditorAPI } from "@rangex/core";

import type { Scheduler, WritableState } from "#utilities";

export interface EditorSettings {
  spellcheck: boolean | null;
  lang: string | null;
}

export interface InitialEditorSettings extends Partial<EditorSettings> {}

export interface SettingsNamespace {
  readonly spellcheck: WritableState<boolean | null>;
  readonly lang: WritableState<string | null>;
}

export interface CreateSettingsNamespaceParams {
  editorAPI: EditorAPI;
  initialSettings: InitialEditorSettings;
  scheduler: Scheduler;
}

export interface ReadSpellcheckParams {
  host: HTMLElement;
}

export type ReadSpellcheckResult = boolean | null;

export interface SetHostAttrParams {
  host: HTMLElement;
  attrName: string;
  value: string | null;
}
