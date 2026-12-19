import type { LinkAttrs } from "@rangex/editor/link";
import type { Accessor } from "solid-js";

export interface ReactiveLinkHandle {
  domAttrs: Accessor<LinkAttrs | null>;
  displayText: Accessor<string>;
  inlineMenuOpen: Accessor<boolean>;
}
