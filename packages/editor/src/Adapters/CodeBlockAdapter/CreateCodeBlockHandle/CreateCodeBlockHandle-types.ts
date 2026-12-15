import type { BlockComponent } from "@rangex/core";

import type { BindDerivedStateParams, Scheduler } from "#utilities";

import type { FloatingElementRegistry, RemoveConfigPort, RemovePublicPort } from "../../_Utilities";
import type {
  CodeBlockTheme,
  OnChangeLanguageCallbackFn,
  OnChangeThemeCallbackFn,
  OnLanguageUpdateCallbackFn,
  OnThemeUpdateCallbackFn,
  PlainTextProviderFn,
} from "../CodeBlockAdapter-types";

export type OnIsQuickActionsOpenUpdateCallbackFn = (isQuickActionsOpen: boolean) => void;

export interface CodeBlockConfigHandleProps {
  readonly component: BlockComponent;

  bindLanguage(params: BindDerivedStateParams<string | null>): () => void;
  bindTheme(params: BindDerivedStateParams<CodeBlockTheme | null>): () => void;
  bindIsQuickActionsOpen(params: BindDerivedStateParams<boolean>): () => void;

  onChangeLanguage(callback: OnChangeLanguageCallbackFn): () => void;
  onChangeTheme(callback: OnChangeThemeCallbackFn): () => void;
  registerPlainTextProvider(provider: PlainTextProviderFn): void;

  createQuickActionsElement(): HTMLDivElement;
  removeQuickActionsElement(): void;
}

export interface CodeBlockConfigHandle extends CodeBlockConfigHandleProps, RemoveConfigPort {}

export interface CodeBlockPublicHandleProps {
  readonly language: string | null;
  readonly theme: CodeBlockTheme | null;
  readonly isQuickActionsOpen: boolean;

  onLanguageUpdate(callback: OnLanguageUpdateCallbackFn): () => void;
  onThemeUpdate(callback: OnThemeUpdateCallbackFn): () => void;
  onIsQuickActionsOpenUpdate(callback: OnIsQuickActionsOpenUpdateCallbackFn): () => void;

  changeLanguage(language: string | null): void;
  changeTheme(theme: CodeBlockTheme | null): void;

  getPlainText(): string[];
}

export interface CodeBlockPublicHandle extends CodeBlockPublicHandleProps, RemovePublicPort {}

export interface CodeBlockHandleInternals {
  plainTextProvider: PlainTextProviderFn | null;
  quickActionsElement: HTMLDivElement | null;
}

export interface CreateCodeBlockHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: FloatingElementRegistry<CodeBlockPublicHandle>;
}

export interface CreateCodeBlockHandleResult extends CodeBlockConfigHandle {}
