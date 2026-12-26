import type { JSX } from "@solidjs/web";
import { createMemo, onSettled } from "solid-js";

import { useEditorContext } from "#context";
import type { Toolbar } from "#toolbar";

import { getVisibleLayout } from "./GetVisibleLayout";
import { WideToolbar } from "./WideToolbar";

export interface EditorToolbarProps {
  class?: JSX.ClassValue;
  toolbar: Toolbar | undefined;
  onHeightChange: (height: number) => void;
}

export const EditorToolbar = (props: EditorToolbarProps) => {
  const editor = useEditorContext();

  const visibleLayout = createMemo(() =>
    getVisibleLayout({ layout: props.toolbar?.wide ?? [], editor }),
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
            flex: visibleLayout().length > 0,
            hidden: visibleLayout().length === 0,
          },
        ]}
      >
        <WideToolbar layout={visibleLayout()} />
      </div>
    </div>
  );
};
