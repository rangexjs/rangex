import type { BlockComponent } from "@rangex/core";

import type { VideoAttrsShape } from "#components/Video";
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
} from "../VideoAdapter-types";

export interface VideoConfigHandleProps {
  readonly component: BlockComponent;
}

export interface VideoConfigHandle
  extends
    VideoConfigHandleProps,
    RemoveConfigPort,
    DOMAttrsConfigPort<VideoAttrsShape>,
    BlockAlignConfigPort,
    CaptionConfigPort,
    SwapToSourcePlaceholderConfigPort,
    QuickActionsConfigPort<QuickActionsAnchorName> {}

export interface VideoPublicHandle
  extends
    RemovePublicPort,
    DOMAttrsPublicPort<VideoAttrsShape>,
    BlockAlignPublicPort,
    CaptionPublicPort,
    SwapToSourcePlaceholderPublicPort,
    QuickActionsPublicPort {}

export interface CreateVideoHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<QuickActionsElementContext, QuickActionsElementOptions>;
}

export interface CreateVideoHandleResult extends VideoConfigHandle {}
