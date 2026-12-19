import type { BlockComponent } from "@rangex/core";

import type { EmbedAttrsShape } from "#components/Embed";
import type { Scheduler } from "#utilities";

import type {
  BlockAlignConfigPort,
  BlockAlignPublicPort,
  CaptionConfigPort,
  CaptionPublicPort,
  DOMAttrsConfigPort,
  DOMAttrsPublicPort,
  ElementRegistry,
  QuickActionsConfigPort,
  QuickActionsPublicPort,
  RemoveConfigPort,
  RemovePublicPort,
  SwapToSourcePlaceholderConfigPort,
  SwapToSourcePlaceholderPublicPort,
} from "../../_Utilities";
import type {
  QuickActionsAnchorName,
  QuickActionsElementContext,
  QuickActionsElementOptions,
} from "../EmbedAdapter-types";

export interface EmbedConfigHandleProps {
  readonly component: BlockComponent;
}

export interface EmbedConfigHandle
  extends
    EmbedConfigHandleProps,
    RemoveConfigPort,
    DOMAttrsConfigPort<EmbedAttrsShape>,
    BlockAlignConfigPort,
    CaptionConfigPort,
    SwapToSourcePlaceholderConfigPort,
    QuickActionsConfigPort<QuickActionsAnchorName> {}

export interface EmbedPublicHandle
  extends
    RemovePublicPort,
    DOMAttrsPublicPort<EmbedAttrsShape>,
    BlockAlignPublicPort,
    CaptionPublicPort,
    SwapToSourcePlaceholderPublicPort,
    QuickActionsPublicPort {}

export interface CreateEmbedHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<QuickActionsElementContext, QuickActionsElementOptions>;
}

export interface CreateEmbedHandleResult extends EmbedConfigHandle {}
