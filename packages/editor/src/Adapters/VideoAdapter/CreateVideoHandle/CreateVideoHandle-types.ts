import type { BlockComponent } from "@rangex/core";

import type { VideoAttrsShape } from "#components/Video";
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

export interface VideoConfigHandleProps {
  readonly component: BlockComponent;
}

export interface VideoConfigHandle
  extends
    VideoConfigHandleProps,
    RemoveConfigPort,
    DOMAttrsConfigPortNext<VideoAttrsShape>,
    BlockAlignConfigPortNext,
    CaptionConfigPortNext,
    SwapToSourcePlaceholderConfigPortNext,
    QuickActionsConfigPortNext {}

export interface VideoPublicHandle
  extends
    RemovePublicPort,
    DOMAttrsPublicPortNext<VideoAttrsShape>,
    BlockAlignPublicPortNext,
    CaptionPublicPortNext,
    SwapToSourcePlaceholderPublicPortNext,
    QuickActionsPublicPortNext {}

export interface CreateVideoHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: FloatingElementRegistry<VideoPublicHandle>;
}

export interface CreateVideoHandleResult extends VideoConfigHandle {}
