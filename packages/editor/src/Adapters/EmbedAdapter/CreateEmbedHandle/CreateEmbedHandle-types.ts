import type { BlockComponent } from "@rangex/core";

import type { EmbedAttrsShape } from "#components/Embed";
import type { Scheduler } from "#utilities";

import type {
  BlockAlignConfigPortNext,
  BlockAlignPublicPortNext,
  CaptionConfigPortNext,
  CaptionPublicPortNext,
  DOMAttrsConfigPortNext,
  DOMAttrsPublicPortNext,
  FloatingElementRegistry,
  QuickActionsConfigPortNext,
  QuickActionsPublicPortNext,
  RemoveConfigPort,
  RemovePublicPort,
  SwapToSourcePlaceholderConfigPortNext,
  SwapToSourcePlaceholderPublicPortNext,
} from "../../_Utilities";

export interface EmbedConfigHandleProps {
  readonly component: BlockComponent;
}

export interface EmbedConfigHandle
  extends
    EmbedConfigHandleProps,
    RemoveConfigPort,
    DOMAttrsConfigPortNext<EmbedAttrsShape>,
    BlockAlignConfigPortNext,
    CaptionConfigPortNext,
    SwapToSourcePlaceholderConfigPortNext,
    QuickActionsConfigPortNext {}

export interface EmbedPublicHandle
  extends
    RemovePublicPort,
    DOMAttrsPublicPortNext<EmbedAttrsShape>,
    BlockAlignPublicPortNext,
    CaptionPublicPortNext,
    SwapToSourcePlaceholderPublicPortNext,
    QuickActionsPublicPortNext {}

export interface CreateEmbedHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: FloatingElementRegistry<EmbedPublicHandle>;
}

export interface CreateEmbedHandleResult extends EmbedConfigHandle {}
