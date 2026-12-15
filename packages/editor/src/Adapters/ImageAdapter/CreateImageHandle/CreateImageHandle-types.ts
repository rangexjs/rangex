import type { BlockComponent } from "@rangex/core";

import type { ImageAttrsShape } from "#components/Image";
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

export interface ImageConfigHandleProps {
  readonly component: BlockComponent;
}

export interface ImageConfigHandle
  extends
    ImageConfigHandleProps,
    RemoveConfigPort,
    DOMAttrsConfigPortNext<ImageAttrsShape>,
    BlockAlignConfigPortNext,
    CaptionConfigPortNext,
    SwapToSourcePlaceholderConfigPortNext,
    QuickActionsConfigPortNext {}

export interface ImagePublicHandle
  extends
    RemovePublicPort,
    DOMAttrsPublicPortNext<ImageAttrsShape>,
    BlockAlignPublicPortNext,
    CaptionPublicPortNext,
    SwapToSourcePlaceholderPublicPortNext,
    QuickActionsPublicPortNext {}

export interface CreateImageHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: FloatingElementRegistry<ImagePublicHandle>;
}

export interface CreateImageHandleResult extends ImageConfigHandle {}
