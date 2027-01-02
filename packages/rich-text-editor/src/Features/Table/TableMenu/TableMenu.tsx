import type { RangeXEditor } from "@rangex/editor";
import { createUniqueId, For, Match, Show, Switch } from "solid-js";

import { Icon } from "#ui";
import { assertNever, getClickPointerType } from "#utilities";

import { TableActionButton } from "../TableActionButton";
import {
  TableSegmentedControl,
  type TableSegmentedControlOptionClickParams,
} from "../TableSegmentedControl";
import type {
  RunTableActionParams,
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

/*
 * Runs the action and focuses the text after it, if it had the focus before or the action was clicked with a mouse.
 * With touch or a pen, focusing it would open the virtual keyboard.
 */
const runTableAction = ({ editor, event, action }: RunTableActionParams) => {
  const wasFocused = editor.selection.isFocused;

  action();

  if (wasFocused || getClickPointerType(event) === "mouse") {
    editor.selection.focus({});
  }
};

interface MenuButtonProps {
  editor: RangeXEditor;
  item: TableMenuButtonItem;
  onClose: () => void;
}

/*
 * Renders the item's action, with a button on it that opens its info, if it has any.
 */
const MenuButton = (props: MenuButtonProps) => {
  const infoPopoverId = createUniqueId();

  const onClick = (event: MouseEvent) => {
    runTableAction({ editor: props.editor, event, action: () => props.item.onClick() });

    // A command on the button wouldn't run if the action removes the item from the menu
    if (props.item.closesMenu) {
      props.onClose();
    }
  };

  return (
    <div class="relative">
      <TableActionButton
        label={props.item.label}
        icon={props.item.icon}
        class={{ "pr-8": !!props.item.info }}
        disabled={props.item.disabled}
        checked={props.item.checked}
        onClick={onClick}
      />

      <Show when={props.item.info}>
        <button
          type="button"
          commandfor={infoPopoverId}
          command="toggle-popover"
          class="btn-neutral-ghost absolute inset-y-0 right-1 my-auto flex h-fit items-center justify-center rounded-sm p-0.5"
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
  const onOptionClick = ({ event, option }: TableSegmentedControlOptionClickParams) => {
    runTableAction({ editor: props.editor, event, action: () => option.onClick() });
  };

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
                      <MenuButton editor={props.editor} item={buttonItem} onClose={props.onClose} />
                    )}
                  </Match>
                  <Match when={item.type === "segmented" && item} keyed>
                    {(segmentedItem) => (
                      <TableSegmentedControl
                        label={segmentedItem.label}
                        options={segmentedItem.options}
                        onOptionClick={onOptionClick}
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
