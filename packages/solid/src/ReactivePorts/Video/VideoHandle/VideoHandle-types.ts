import type { BlockAlignValue, CaptionPosition } from "@rangex/editor";
import type { VideoAttrs } from "@rangex/editor/video";
import type { Accessor } from "solid-js";

export interface ReactiveVideoHandle {
  domAttrs: Accessor<VideoAttrs | null>;
  align: Accessor<BlockAlignValue>;
  captionEnabled: Accessor<boolean>;
  captionPosition: Accessor<CaptionPosition>;
  quickActionsOpen: Accessor<boolean>;
}
