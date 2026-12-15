import type { BlockComponent } from "@rangex/core";

import type { ImageAttrsShape } from "#components/Image";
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

export interface ImageConfigHandleProps {
  readonly component: BlockComponent;
}

export interface ImageConfigHandle
  extends
    ImageConfigHandleProps,
    RemoveConfigPort,
    DOMAttrsConfigPortNext<ImageAttrsShape>,
    BlockAlignConfigPort,
    CaptionConfigPort,
    SwapToSourcePlaceholderConfigPort,
    QuickActionsConfigPortNext {}

export interface ImagePublicHandle
  extends
    RemovePublicPort,
    DOMAttrsPublicPortNext<ImageAttrsShape>,
    BlockAlignPublicPort,
    CaptionPublicPort,
    SwapToSourcePlaceholderPublicPort,
    QuickActionsPublicPortNext {}

export interface CreateImageHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: FloatingElementRegistry<ImagePublicHandle>;
}

export interface CreateImageHandleResult extends ImageConfigHandle {}
