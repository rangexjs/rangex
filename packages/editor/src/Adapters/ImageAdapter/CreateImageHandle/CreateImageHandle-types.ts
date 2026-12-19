import type { BlockComponent } from "@rangex/core";

import type { ImageAttrsShape } from "#components/Image";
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
} from "../ImageAdapter-types";

export interface ImageConfigHandleProps {
  readonly component: BlockComponent;
}

export interface ImageConfigHandle
  extends
    ImageConfigHandleProps,
    RemoveConfigPort,
    DOMAttrsConfigPort<ImageAttrsShape>,
    BlockAlignConfigPort,
    CaptionConfigPort,
    SwapToSourcePlaceholderConfigPort,
    QuickActionsConfigPort<QuickActionsAnchorName> {}

export interface ImagePublicHandle
  extends
    RemovePublicPort,
    DOMAttrsPublicPort<ImageAttrsShape>,
    BlockAlignPublicPort,
    CaptionPublicPort,
    SwapToSourcePlaceholderPublicPort,
    QuickActionsPublicPort {}

export interface CreateImageHandleParams {
  component: BlockComponent;
  scheduler: Scheduler;
  quickActionsRegistry: ElementRegistry<QuickActionsElementContext, QuickActionsElementOptions>;
}

export interface CreateImageHandleResult extends ImageConfigHandle {}
