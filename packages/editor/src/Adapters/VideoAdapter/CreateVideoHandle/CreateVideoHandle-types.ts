import type { BlockComponent } from "@rangex/core";

import type { VideoAttrsShape } from "#components/Video";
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

export interface VideoConfigHandleProps {
  readonly component: BlockComponent;
}

export interface VideoConfigHandle
  extends
    VideoConfigHandleProps,
    RemoveConfigPort,
    DOMAttrsConfigPortNext<VideoAttrsShape>,
    BlockAlignConfigPort,
    CaptionConfigPort,
    SwapToSourcePlaceholderConfigPort,
    QuickActionsConfigPortNext {}

export interface VideoPublicHandle
  extends
    RemovePublicPort,
    DOMAttrsPublicPortNext<VideoAttrsShape>,
    BlockAlignPublicPort,
    CaptionPublicPort,
    SwapToSourcePlaceholderPublicPort,
    QuickActionsPublicPortNext {}

export interface CreateVideoHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: FloatingElementRegistry<VideoPublicHandle>;
}

export interface CreateVideoHandleResult extends VideoConfigHandle {}
