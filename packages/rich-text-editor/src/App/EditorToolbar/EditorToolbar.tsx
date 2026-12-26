import type { JSX } from "@solidjs/web";
import { createMemo, For, Match, onSettled, Show, Switch } from "solid-js";

import { useEditorContext } from "#context";
import type { ToolbarLayout } from "#toolbar";

import { ComponentDropdownButton } from "./ComponentDropdownButton";
import { getVisibleLayout } from "./GetVisibleLayout";

export interface EditorToolbarProps {
  class?: JSX.ClassValue;
  layout: ToolbarLayout;
  onHeightChange: (height: number) => void;
}

export const EditorToolbar = (props: EditorToolbarProps) => {
  const editor = useEditorContext();

  const visibleLayout = createMemo(() => getVisibleLayout({ layout: props.layout, editor }));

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
        <For each={visibleLayout()}>
          {(row) => (
            <div class="flex flex-wrap gap-1.5">
              <For each={row}>
                {(group, index) => (
                  <>
                    <span class="space-x-0.5">
                      <For each={group}>
                        {(item) => (
                          <Switch>
                            <Match when={item.type === "button" && item} keyed>
                              {(button) => <button.component />}
                            </Match>
                            <Match when={item.type === "component-dropdown" && item} keyed>
                              {(dropdown) => <ComponentDropdownButton dropdown={dropdown} />}
                            </Match>
                          </Switch>
                        )}
                      </For>
                    </span>
                    <Show when={index() < row.length - 1}>
                      <hr
                        aria-orientation="vertical"
                        class="h-auto w-px border-0 bg-neutral-200 dark:bg-neutral-700"
                      />
                    </Show>
                  </>
                )}
              </For>
            </div>
          )}
        </For>
      </div>
    </div>
  );
};
