import type { BlockComponent } from "@rangex/core";

import type { EmbedAttrsShape } from "#components/Embed";
import type { Scheduler } from "#utilities";

import type {
  BlockAlignConfigPort,
  BlockAlignPublicPort,
  CaptionConfigPort,
  CaptionPublicPort,
  DOMAttrsConfigPortNext,
  DOMAttrsPublicPortNext,
  FloatingElementRegistry,
  QuickActionsConfigPortNext,
  QuickActionsPublicPortNext,
  RemoveConfigPort,
  RemovePublicPort,
  SwapToSourcePlaceholderConfigPort,
  SwapToSourcePlaceholderPublicPort,
} from "../../_Utilities";

export interface EmbedConfigHandleProps {
  readonly component: BlockComponent;
}

export interface EmbedConfigHandle
  extends
    EmbedConfigHandleProps,
    RemoveConfigPort,
    DOMAttrsConfigPortNext<EmbedAttrsShape>,
    BlockAlignConfigPort,
    CaptionConfigPort,
    SwapToSourcePlaceholderConfigPort,
    QuickActionsConfigPortNext {}

export interface EmbedPublicHandle
  extends
    RemovePublicPort,
    DOMAttrsPublicPortNext<EmbedAttrsShape>,
    BlockAlignPublicPort,
    CaptionPublicPort,
    SwapToSourcePlaceholderPublicPort,
    QuickActionsPublicPortNext {}

export interface CreateEmbedHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: FloatingElementRegistry<EmbedPublicHandle>;
}

export interface CreateEmbedHandleResult extends EmbedConfigHandle {}
