import { For, Match, Show, Switch } from "solid-js";

import type { ToolbarLayout } from "#toolbar";

import { ComponentDropdownButton } from "../ComponentDropdownButton";

interface WideToolbarProps {
  layout: ToolbarLayout;
}

export const WideToolbar = (props: WideToolbarProps) => {
  return (
    <For each={props.layout}>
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
  );
};
