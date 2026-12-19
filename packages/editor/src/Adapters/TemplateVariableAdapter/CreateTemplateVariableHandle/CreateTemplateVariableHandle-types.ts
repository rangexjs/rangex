import type { InlineComponent } from "@rangex/core";

import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

import type {
  ElementRegistry,
  QuickActionsConfigPort,
  QuickActionsPublicPort,
  UnwrapConfigPort,
  UnwrapPublicPort,
} from "../../_Utilities";
import type {
  QuickActionsAnchorName,
  QuickActionsElementContext,
  QuickActionsElementOptions,
} from "../TemplateVariableAdapter-types";

export interface TemplateVariableConfigHandleProps {
  readonly component: InlineComponent;

  bindFieldName(params: BindDerivedStateParams<string>): () => void;
  bindDisplayText(params: BindDerivedStateParams<string>): () => void;
}

export interface TemplateVariableConfigHandle
  extends
    TemplateVariableConfigHandleProps,
    UnwrapConfigPort,
    QuickActionsConfigPort<QuickActionsAnchorName> {}

export interface TemplateVariablePublicHandleProps {
  readonly fieldName: ReadableState<string>;
  readonly displayText: ReadableState<string>;
}

export interface TemplateVariablePublicHandle
  extends TemplateVariablePublicHandleProps, UnwrapPublicPort, QuickActionsPublicPort {}

export interface CreateTemplateVariableHandleParams {
  component: InlineComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<QuickActionsElementContext, QuickActionsElementOptions>;
}

export interface CreateTemplateVariableHandleResult extends TemplateVariableConfigHandle {}
