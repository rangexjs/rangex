import { For, Match, Show, Switch } from "solid-js";

import type { ToolbarRow } from "#toolbar";

import { ComponentDropdownButton } from "../ComponentDropdownButton";

interface ToolbarGroupsProps {
  row: ToolbarRow;
}

/*
 * The groups of a toolbar row, with a separator between them.
 */
export const ToolbarGroups = (props: ToolbarGroupsProps) => {
  return (
    <For each={props.row}>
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
          <Show when={index() < props.row.length - 1}>
            <hr
              aria-orientation="vertical"
              class="h-auto w-px border-0 bg-neutral-200 dark:bg-neutral-700"
            />
          </Show>
        </>
      )}
    </For>
  );
};
