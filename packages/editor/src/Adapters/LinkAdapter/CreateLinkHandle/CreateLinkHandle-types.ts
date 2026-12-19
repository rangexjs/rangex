import type { InlineComponent } from "@rangex/core";

import type { LinkAttrsShape } from "#components/Link";
import type { BindDerivedStateParams, Scheduler, WritableState } from "#utilities";

import type {
  DOMAttrsConfigPort,
  DOMAttrsPublicPort,
  ElementRegistry,
  InlineMenuConfigPort,
  InlineMenuPublicPort,
  UnwrapConfigPort,
  UnwrapPublicPort,
} from "../../_Utilities";
import type {
  InlineMenuAnchorName,
  InlineMenuElementContext,
  InlineMenuElementOptions,
} from "../LinkAdapter-types";

export type OnSetDisplayTextCallbackFn = (displayText: string) => void;

export interface LinkConfigHandleProps {
  readonly component: InlineComponent;

  bindDisplayText(params: BindDerivedStateParams<string>): () => void;

  onSetDisplayText(callback: OnSetDisplayTextCallbackFn): () => void;
}

export interface LinkConfigHandle
  extends
    LinkConfigHandleProps,
    UnwrapConfigPort,
    DOMAttrsConfigPort<LinkAttrsShape>,
    InlineMenuConfigPort<InlineMenuAnchorName> {}

export interface LinkPublicHandleProps {
  readonly displayText: WritableState<string>;
}

export interface LinkPublicHandle
  extends
    LinkPublicHandleProps,
    UnwrapPublicPort,
    DOMAttrsPublicPort<LinkAttrsShape>,
    InlineMenuPublicPort {}

export interface CreateLinkHandleParams {
  component: InlineComponent;
  scheduler: Scheduler;
  inlineMenuRegistry: ElementRegistry<InlineMenuElementContext, InlineMenuElementOptions>;
}

export interface CreateLinkHandleResult extends LinkConfigHandle {}
