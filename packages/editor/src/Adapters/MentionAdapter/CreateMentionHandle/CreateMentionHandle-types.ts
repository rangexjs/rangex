import type { InlineComponent } from "@rangex/core";

import type { BindDerivedStateParams, ReadableState, Scheduler } from "#utilities";

import type {
  ElementRegistry,
  QuickActionsConfigPort,
  QuickActionsPublicPort,
  UnwrapConfigPort,
  UnwrapPublicPort,
} from "../../_Utilities";
import type { QuickActionsElementContext } from "../MentionAdapter-types";

export interface MentionConfigHandleProps {
  readonly component: InlineComponent;

  bindUserId(params: BindDerivedStateParams<string>): () => void;
  bindDisplayText(params: BindDerivedStateParams<string>): () => void;
}

export interface MentionConfigHandle
  extends MentionConfigHandleProps, UnwrapConfigPort, QuickActionsConfigPort {}

export interface MentionPublicHandleProps {
  readonly userId: ReadableState<string>;
  readonly displayText: ReadableState<string>;
}

export interface MentionPublicHandle
  extends MentionPublicHandleProps, UnwrapPublicPort, QuickActionsPublicPort {}

export interface CreateMentionHandleParams {
  component: InlineComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<QuickActionsElementContext>;
}

export interface CreateMentionHandleResult extends MentionConfigHandle {}
