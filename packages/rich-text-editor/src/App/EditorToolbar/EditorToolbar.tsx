import type { JSX } from "@solidjs/web";
import { createMemo, onSettled, Show } from "solid-js";

import { useEditorContext } from "#context";
import type { Toolbar } from "#toolbar";
import { createMediaQuery } from "#utilities";

import type { KeyboardNavigation } from "../_Utilities";
import { getVisibleNarrowRow, getVisibleWideRows } from "./GetVisibleRows";
import { NarrowToolbar } from "./NarrowToolbar";
import { WideToolbar } from "./WideToolbar";

export interface EditorToolbarProps {
  class?: JSX.ClassValue;
  toolbar: Toolbar | undefined;
  onHeightChange: (height: number) => void;
  keyboardNavigation: KeyboardNavigation;
}

export const EditorToolbar = (props: EditorToolbarProps) => {
  const editor = useEditorContext();

  const isWide = createMediaQuery("(min-width: 640px)");

  const wideRows = createMemo(() =>
    getVisibleWideRows({ rows: props.toolbar?.wide ?? [], editor }),
  );

  const narrowRow = createMemo(() =>
    getVisibleNarrowRow({ row: props.toolbar?.narrow ?? [], editor }),
  );

  const isEmpty = createMemo(() => (isWide() ? !wideRows().length : !narrowRow().length));

  let toolbar: HTMLDivElement;

  onSettled(() => {
    const resizeObserver = new ResizeObserver(([entry]) => {
      const [{ blockSize }] = entry.borderBoxSize;

      props.onHeightChange(blockSize);
    });

    resizeObserver.observe(toolbar, { box: "border-box" });

    return () => {
      resizeObserver.disconnect();
    };
  });

  return (
    <div
      class={[
        "pointer-events-none absolute inset-x-0 top-0 bottom-(--rx-toolbar-limit,100px) z-30",
        props.class,
      ]}
    >
      <div
        ref={(el) => {
          toolbar = el;
          props.keyboardNavigation.set({ toolbar: el });
        }}
        role="toolbar"
        aria-label="Editor toolbar, press Escape to go to the text"
        hidden={isEmpty()}
        class="pointer-events-auto sticky top-(--rx-toolbar-offset,0px) border-b border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950"
      >
        <Show
          when={isWide()}
          fallback={
            <NarrowToolbar row={narrowRow()} keyboardNavigation={props.keyboardNavigation} />
          }
        >
          <WideToolbar rows={wideRows()} />
        </Show>
      </div>
    </div>
  );
};
