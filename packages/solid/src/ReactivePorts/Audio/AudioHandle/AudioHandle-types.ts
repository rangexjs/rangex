import type { BlockAlignValue, CaptionPosition } from "@rangex/editor";
import type { AudioAttrs } from "@rangex/editor/audio";
import type { Accessor } from "solid-js";

export interface ReactiveAudioHandle {
  domAttrs: Accessor<AudioAttrs | null>;
  align: Accessor<BlockAlignValue>;
  captionEnabled: Accessor<boolean>;
  captionPosition: Accessor<CaptionPosition>;
  quickActionsOpen: Accessor<boolean>;
}
