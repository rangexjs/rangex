import type { RangeXEditor } from "@rangex/editor";
import type { LinkPublicHandle } from "@rangex/editor/link";

export interface LinkMenuProps {
  editor: RangeXEditor;
  handle: LinkPublicHandle;
  element: HTMLDivElement;
}
