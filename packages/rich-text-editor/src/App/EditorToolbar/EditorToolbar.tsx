import type { JSX } from "@solidjs/web";
import { createMemo, onSettled, Show } from "solid-js";

import { useEditorContext } from "#context";
import type { Toolbar } from "#toolbar";
import { createMediaQuery } from "#utilities";

import { getVisibleLayout, getVisibleRow } from "./GetVisibleLayout";
import { NarrowToolbar } from "./NarrowToolbar";
import { WideToolbar } from "./WideToolbar";

export interface EditorToolbarProps {
  class?: JSX.ClassValue;
  toolbar: Toolbar | undefined;
  onHeightChange: (height: number) => void;
}

export const EditorToolbar = (props: EditorToolbarProps) => {
  const editor = useEditorContext();

  const isWide = createMediaQuery("(min-width: 640px)");

  const wideLayout = createMemo(() =>
    getVisibleLayout({ layout: props.toolbar?.wide ?? [], editor }),
  );

  const narrowRow = createMemo(() => getVisibleRow({ row: props.toolbar?.narrow ?? [], editor }));

  const isEmpty = createMemo(() =>
    isWide() ? wideLayout().length === 0 : narrowRow().length === 0,
  );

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
    // Lies over the content without taking up space. The sticky toolbar can't leave it, so it ends where the toolbar stops.
    <div
      class={[
        "pointer-events-none absolute inset-x-0 top-0 bottom-(--rx-toolbar-limit,100px) z-10",
        props.class,
      ]}
    >
      <div
        ref={(el) => (toolbar = el)}
        class={[
          "pointer-events-auto sticky top-(--rx-toolbar-offset,0px) flex-col gap-1 border-b border-neutral-200 bg-white p-2 dark:border-neutral-800 dark:bg-neutral-950",
          {
            flex: !isEmpty(),
            hidden: isEmpty(),
          },
        ]}
      >
        <Show when={isWide()} fallback={<NarrowToolbar row={narrowRow()} />}>
          <WideToolbar layout={wideLayout()} />
        </Show>
      </div>
    </div>
  );
};
