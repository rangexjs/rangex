import { createMobileBar } from "@rangex/editor/helpers";
import { FloatingPortal } from "@rangex/solid";
import { onCleanup } from "solid-js";

import { useEditorContext } from "#context";

import type { MobileBarProps } from "./MobileBar-types";

/*
 * The bar shown on touch devices while the content is edited: above the virtual keyboard, or at the bottom of the screen.
 */
export const MobileBar = (props: MobileBarProps) => {
  const editor = useEditorContext();

  const { element, cleanup } = createMobileBar({ editor, editorContainer: props.editorContainer });

  onCleanup(() => {
    cleanup();
  });

  return (
    <FloatingPortal
      mount={element}
      class="h-11 border-t border-neutral-200 bg-white p-0 transition-none! select-none dark:border-neutral-800 dark:bg-neutral-950"
    >
      {null}
    </FloatingPortal>
  );
};
