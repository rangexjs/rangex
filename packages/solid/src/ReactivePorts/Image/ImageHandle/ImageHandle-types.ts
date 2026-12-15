import type { BlockAlignValue, CaptionPosition } from "@rangex/editor";
import type { ImageAttrs } from "@rangex/editor/image";
import type { Accessor } from "solid-js";

export interface ReactiveImageHandle {
  domAttrs: Accessor<ImageAttrs | null>;
  align: Accessor<BlockAlignValue>;
  captionEnabled: Accessor<boolean>;
  captionPosition: Accessor<CaptionPosition>;
  quickActionsOpen: Accessor<boolean>;
}
