import { attachMobileBar } from "@rangex/editor/helpers";
import { onSettled } from "solid-js";

import { useEditorContext } from "#context";

import type { MobileBarProps } from "./MobileBar-types";

/*
 * The bar right above the virtual keyboard, shown while the keyboard is open for the editor's content.
 */
export const MobileBar = (props: MobileBarProps) => {
  const editor = useEditorContext();

  let bar: HTMLDivElement | undefined;

  onSettled(() => {
    if (!bar) {
      throw new Error("Bar can't be undefined.");
    }

    const detach = attachMobileBar({ editor, editorContainer: props.editorContainer, bar });

    return detach;
  });

  return (
    <div
      ref={bar}
      role="presentation"
      class="h-11 border-t border-neutral-200 bg-white p-0 transition-none! select-none dark:border-neutral-800 dark:bg-neutral-950"
    />
  );
};
