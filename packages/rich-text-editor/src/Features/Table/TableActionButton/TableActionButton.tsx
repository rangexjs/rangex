import { createUniqueId, Show } from "solid-js";

import { Icon } from "#ui";

import type { TableActionButtonProps } from "./TableActionButton-types";

/*
 * A table menu's action: runs it and closes the menu, with a popover telling why it's disabled.
 */
export const TableActionButton = (props: TableActionButtonProps) => {
  const popoverId = createUniqueId();

  return (
    <div class="flex flex-nowrap gap-1">
      <button
        type="button"
        commandfor={props.mainPopoverId}
        command="hide-popover"
        class="btn-menu-item w-full rounded-sm p-1 text-start text-sm font-semibold whitespace-nowrap"
        data-checked={`${!!props.checked()}`}
        onClick={props.onClick}
        disabled={props.disabled()}
      >
        {props.label}
      </button>
      <Show when={props.disabled() && props.info()}>
        <button
          type="button"
          commandfor={popoverId}
          command="toggle-popover"
          class="mr-1 self-center"
        >
          <Icon name="Info" title="More info" class="size-3 text-blue-500" />
        </button>
        <div
          id={popoverId}
          popover="auto"
          class="mt-1.5 w-max max-w-60 overflow-visible rounded-sm border border-neutral-200 bg-white p-1 text-xs text-neutral-800 shadow-xs [position-area:center_bottom] dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-200"
        >
          <span class="absolute -top-1 left-1/2 inline-block size-2 -translate-x-1/2 rotate-45 border-t border-l border-neutral-200 bg-white dark:border-neutral-700 dark:bg-neutral-800" />
          {props.info()}
        </div>
      </Show>
    </div>
  );
};
