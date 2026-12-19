import type { InlineComponent } from "@rangex/core";

import type { LinkAttrsShape } from "#components/Link";
import type { BindDerivedStateParams, ReadableState, Scheduler, WritableState } from "#utilities";

import type {
  DOMAttrsConfigPort,
  DOMAttrsPublicPort,
  ElementRegistry,
  UnwrapConfigPort,
  UnwrapPublicPort,
} from "../../_Utilities";
import type { LinkMenuElementContext } from "../LinkAdapter-types";

export type OnSetDisplayTextCallbackFn = (displayText: string) => void;

export interface LinkConfigHandleProps {
  readonly component: InlineComponent;

  bindDisplayText(params: BindDerivedStateParams<string>): () => void;
  bindLinkMenuOpen(params: BindDerivedStateParams<boolean>): () => void;

  onSetDisplayText(callback: OnSetDisplayTextCallbackFn): () => void;

  createLinkMenuElement(): HTMLDivElement;
  removeLinkMenuElement(): void;
}

export interface LinkConfigHandle
  extends LinkConfigHandleProps, UnwrapConfigPort, DOMAttrsConfigPort<LinkAttrsShape> {}

export interface LinkPublicHandleProps {
  readonly displayText: WritableState<string>;
  readonly linkMenuOpen: ReadableState<boolean>;
}

export interface LinkPublicHandle
  extends LinkPublicHandleProps, UnwrapPublicPort, DOMAttrsPublicPort<LinkAttrsShape> {}

export interface LinkHandleInternals {
  linkMenuElement: HTMLDivElement | null;
}

export interface CreateLinkHandleParams {
  component: InlineComponent;
  scheduler: Scheduler;
  linkMenuRegistry: ElementRegistry<LinkMenuElementContext, never>;
}

export interface CreateLinkHandleResult extends LinkConfigHandle {}
