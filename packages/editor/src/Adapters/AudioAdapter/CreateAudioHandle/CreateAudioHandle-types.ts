import type { BlockComponent } from "@rangex/core";

import type { AudioAttrsShape } from "#components/Audio";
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

export interface AudioConfigHandleProps {
  readonly component: BlockComponent;
}

export interface AudioConfigHandle
  extends
    AudioConfigHandleProps,
    RemoveConfigPort,
    DOMAttrsConfigPortNext<AudioAttrsShape>,
    BlockAlignConfigPortNext,
    CaptionConfigPortNext,
    SwapToSourcePlaceholderConfigPortNext,
    QuickActionsConfigPortNext {}

export interface AudioPublicHandle
  extends
    RemovePublicPort,
    DOMAttrsPublicPortNext<AudioAttrsShape>,
    BlockAlignPublicPortNext,
    CaptionPublicPortNext,
    SwapToSourcePlaceholderPublicPortNext,
    QuickActionsPublicPortNext {}

export interface CreateAudioHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: FloatingElementRegistry<AudioPublicHandle>;
}

export interface CreateAudioHandleResult extends AudioConfigHandle {}
