import type { BlockComponent } from "@rangex/core";

import type { BindDerivedStateParams, ReadableState, Scheduler, WritableState } from "#utilities";

import type { FloatingElementRegistry, RemoveConfigPort, RemovePublicPort } from "../../_Utilities";
import type {
  CodeBlockTheme,
  OnChangeLanguageCallbackFn,
  OnChangeThemeCallbackFn,
  PlainTextProviderFn,
} from "../CodeBlockAdapter-types";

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
  readonly language: WritableState<string | null>;
  readonly theme: WritableState<CodeBlockTheme | null>;
  readonly isQuickActionsOpen: ReadableState<boolean>;

  getPlainText(): string[];
}

export interface CodeBlockPublicHandle extends CodeBlockPublicHandleProps, RemovePublicPort {}

export interface CodeBlockHandleInternals {
  quickActionsElement: HTMLDivElement | null;
}

export interface CreateCodeBlockHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: FloatingElementRegistry<CodeBlockPublicHandle>;
}

export interface CreateCodeBlockHandleResult extends CodeBlockConfigHandle {}
