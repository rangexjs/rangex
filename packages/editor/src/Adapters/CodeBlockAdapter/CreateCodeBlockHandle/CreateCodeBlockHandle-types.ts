import type { BlockComponent } from "@rangex/core";

import type { BindDerivedStateParams, Scheduler, WritableState } from "#utilities";

import type {
  ElementRegistry,
  QuickActionsConfigPort,
  QuickActionsPublicPort,
  RemoveConfigPort,
  RemovePublicPort,
} from "../../_Utilities";
import type {
  CodeBlockTheme,
  OnSetLanguageCallbackFn,
  OnSetThemeCallbackFn,
  PlainTextProviderFn,
} from "../CodeBlockAdapter-types";
import type {
  QuickActionsAnchorName,
  QuickActionsElementContext,
  QuickActionsElementOptions,
} from "../CodeBlockAdapter-types";

export interface CodeBlockConfigHandleProps {
  readonly component: BlockComponent;

  bindLanguage(params: BindDerivedStateParams<string | null>): () => void;
  bindTheme(params: BindDerivedStateParams<CodeBlockTheme | null>): () => void;

  onSetLanguage(callback: OnSetLanguageCallbackFn): () => void;
  onSetTheme(callback: OnSetThemeCallbackFn): () => void;
  registerPlainTextProvider(provider: PlainTextProviderFn): void;
}

export interface CodeBlockConfigHandle
  extends
    CodeBlockConfigHandleProps,
    RemoveConfigPort,
    QuickActionsConfigPort<QuickActionsAnchorName> {}

export interface CodeBlockPublicHandleProps {
  readonly language: WritableState<string | null>;
  readonly theme: WritableState<CodeBlockTheme | null>;

  getPlainText(): string[];
}

export interface CodeBlockPublicHandle
  extends CodeBlockPublicHandleProps, RemovePublicPort, QuickActionsPublicPort {}

export interface CreateCodeBlockHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<QuickActionsElementContext, QuickActionsElementOptions>;
}

export interface CreateCodeBlockHandleResult extends CodeBlockConfigHandle {}
