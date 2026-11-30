import type { Accessor } from "solid-js";

export interface ReactiveCharacterCountPort {
  characters: Accessor<number>;
  words: Accessor<number>;
}
