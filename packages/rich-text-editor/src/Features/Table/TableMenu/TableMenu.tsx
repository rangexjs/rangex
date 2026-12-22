import { createUniqueId, For, Match, Show, Switch } from "solid-js";

import { Icon } from "#ui";
import { assertNever } from "#utilities";

import { TableActionButton } from "../TableActionButton";
import { TableSegmentedControl } from "../TableSegmentedControl";
import type {
  TableMenuButtonItem,
  TableMenuGroup,
  TableMenuItem,
  TableMenuProps,
} from "./TableMenu-types";

/** Returns whether the item, or any of its options, is available. */
const isItemAvailable = (item: TableMenuItem) => {
  if (item.type === "button") {
    const isAvailable = !item.disabled();

    return isAvailable;
  }

  if (item.type === "segmented") {
    const isAvailable = item.options.some((option) => !option.disabled());

    return isAvailable;
  }

  return assertNever(item);
};

/** Returns whether any of the group's items is available. */
export const isTableMenuGroupAvailable = (group: TableMenuGroup) => {
  const isAvailable = group.some((item) => isItemAvailable(item));

  return isAvailable;
};

interface MenuButtonProps {
  mainPopoverId: string;
  item: TableMenuButtonItem;
}

/*
 * Renders the item's action, with a button on it that opens its info, if it has any.
 */
const MenuButton = (props: MenuButtonProps) => {
  const infoPopoverId = createUniqueId();

  return (
    <div class="relative">
      <TableActionButton
        commandfor={props.mainPopoverId}
        command={props.item.closesMenu ? "hide-popover" : undefined}
        label={props.item.label}
        icon={props.item.icon}
        class={{ "pr-8": !!props.item.info }}
        disabled={props.item.disabled}
        checked={props.item.checked}
        onClick={props.item.onClick}
      />

      <Show when={props.item.info}>
        <button
          type="button"
          commandfor={infoPopoverId}
          command="toggle-popover"
          class="btn-neutral-ghost absolute top-1/2 right-1 flex -translate-y-1/2 items-center justify-center rounded-sm p-0.5"
          aria-label={`About ${props.item.label.toLowerCase()}`}
        >
          <Icon name="Info" class="size-4" />
        </button>

        <div
          id={infoPopoverId}
          popover="auto"
          class="w-60 space-y-2 rounded-lg border border-neutral-200 bg-white p-2 text-xs text-neutral-500 shadow-sm [position-area:right_span-bottom] [position-try:flip-inline] dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400"
        >
          {props.item.info?.()}
        </div>
      </Show>
    </div>
  );
};

/** Renders a table menu's available items. A group starts with a separator, hidden when it's the menu's first child. */
export const TableMenu = (props: TableMenuProps) => {
  return (
    <For each={props.groups}>
      {(group) => (
        <Show when={isTableMenuGroupAvailable(group)}>
          <hr class="my-0.5 border-neutral-200 first:hidden dark:border-neutral-800" />

          <For each={group}>
            {(item) => (
              <Show when={isItemAvailable(item)}>
                <Switch>
                  <Match when={item.type === "button" && item} keyed>
                    {(buttonItem) => (
                      <MenuButton mainPopoverId={props.mainPopoverId} item={buttonItem} />
                    )}
                  </Match>
                  <Match when={item.type === "segmented" && item} keyed>
                    {(segmentedItem) => (
                      <TableSegmentedControl
                        label={segmentedItem.label}
                        options={segmentedItem.options}
                      />
                    )}
                  </Match>
                </Switch>
              </Show>
            )}
          </For>
        </Show>
      )}
    </For>
  );
};
