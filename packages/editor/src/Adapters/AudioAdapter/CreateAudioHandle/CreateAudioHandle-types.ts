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
  QuickActionsConfigPort,
  QuickActionsPublicPort,
  RemoveConfigPort,
  RemovePublicPort,
  SwapToSourcePlaceholderConfigPort,
  SwapToSourcePlaceholderPublicPort,
} from "../../_Utilities";
import type { QuickActionsElementContext } from "../AudioAdapter-types";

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
    QuickActionsConfigPort {}

export interface AudioPublicHandle
  extends
    RemovePublicPort,
    DOMAttrsPublicPort<AudioAttrsShape>,
    BlockAlignPublicPort,
    CaptionPublicPort,
    SwapToSourcePlaceholderPublicPort,
    QuickActionsPublicPort {}

export interface CreateAudioHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<QuickActionsElementContext>;
}

export interface CreateAudioHandleResult extends AudioConfigHandle {}
