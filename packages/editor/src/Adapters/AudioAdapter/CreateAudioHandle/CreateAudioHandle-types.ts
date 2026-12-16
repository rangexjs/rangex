import type { BlockComponent } from "@rangex/core";

import type { AudioAttrsShape } from "#components/Audio";
import type { Scheduler } from "#utilities";

import type {
  BlockAlignConfigPort,
  BlockAlignPublicPort,
  CaptionConfigPort,
  CaptionPublicPort,
  DOMAttrsConfigPort,
  DOMAttrsPublicPort,
  ElementRegistry,
  QuickActionsConfigPortNext,
  QuickActionsPublicPortNext,
  RemoveConfigPort,
  RemovePublicPort,
  SwapToSourcePlaceholderConfigPort,
  SwapToSourcePlaceholderPublicPort,
} from "../../_Utilities";

export interface AudioConfigHandleProps {
  readonly component: BlockComponent;
}

export interface AudioConfigHandle
  extends
    AudioConfigHandleProps,
    RemoveConfigPort,
    DOMAttrsConfigPort<AudioAttrsShape>,
    BlockAlignConfigPort,
    CaptionConfigPort,
    SwapToSourcePlaceholderConfigPort,
    QuickActionsConfigPortNext {}

export interface AudioPublicHandle
  extends
    RemovePublicPort,
    DOMAttrsPublicPort<AudioAttrsShape>,
    BlockAlignPublicPort,
    CaptionPublicPort,
    SwapToSourcePlaceholderPublicPort,
    QuickActionsPublicPortNext {}

export interface CreateAudioHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<AudioPublicHandle>;
}

export interface CreateAudioHandleResult extends AudioConfigHandle {}
