import type { BlockAlignValue, CaptionPosition } from "@rangex/editor";
import type { EmbedAttrs } from "@rangex/editor/embed";
import type { Accessor } from "solid-js";

export interface ReactiveEmbedHandle {
  domAttrs: Accessor<EmbedAttrs | null>;
  align: Accessor<BlockAlignValue>;
  captionEnabled: Accessor<boolean>;
  captionPosition: Accessor<CaptionPosition>;
  quickActionsOpen: Accessor<boolean>;
}
