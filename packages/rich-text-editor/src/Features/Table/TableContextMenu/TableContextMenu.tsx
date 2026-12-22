import { TableHandle } from "@rangex/solid";
import { createUniqueId, For, onCleanup, Show } from "solid-js";

import { Icon } from "#ui";
import { assertNever, finishTransitions, hidePopoverIfOpen } from "#utilities";

import { TableActionButton } from "../TableActionButton";
import { TableMenuSeparator } from "../TableMenuSeparator";
import { TableSegmentedControl } from "../TableSegmentedControl";
import { type ContextMenuItem, createContextMenuItems } from "./ContextMenuItems";
import type { TableContextMenuProps } from "./TableContextMenu-types";

/** Returns whether the item, or any item it holds, is available. */
const isItemAvailable = (item: ContextMenuItem): boolean => {
  if (item.type === "button") {
    const isAvailable = !item.disabled();

    return isAvailable;
  }

  if (item.type === "segmented") {
    const isAvailable = item.options.some((option) => !option.disabled());

    return isAvailable;
  }

  if (item.type === "group") {
    const isAvailable = item.items.some((subItem) => isItemAvailable(subItem));

    return isAvailable;
  }

  return assertNever(item);
};

interface MenuProps {
  ref?: HTMLDivElement;
  mainPopoverId: string;
  popoverId: string;
  items: ContextMenuItem[];
}

interface MenuItemsProps {
  mainPopoverId: string;
  items: ContextMenuItem[];
}

/*
 * Renders the available items. A group starts with a separator, hidden when it's the menu's first child.
 */
const MenuItems = (props: MenuItemsProps) => {
  return (
    <For each={props.items}>
      {(item) => {
        if (item.type === "button") {
          return (
            <Show when={isItemAvailable(item)}>
              <TableActionButton
                commandfor={props.mainPopoverId}
                command="hide-popover"
                {...item}
              />
            </Show>
          );
        }

        if (item.type === "segmented") {
          return (
            <Show when={isItemAvailable(item)}>
              <TableSegmentedControl label={item.label} options={item.options} />
            </Show>
          );
        }

        if (item.type === "group") {
          return (
            <Show when={isItemAvailable(item)}>
              <TableMenuSeparator />
              <MenuItems mainPopoverId={props.mainPopoverId} items={item.items} />
            </Show>
          );
        }

        return assertNever(item);
      }}
    </For>
  );
};

const Menu = (props: MenuProps) => {
  return (
    <div
      ref={props.ref}
      id={props.popoverId}
      popover="auto"
      class="flex-col gap-0.5 rounded-lg border border-neutral-300 bg-white p-1 shadow-sm [position-area:right_span-all] [position-try:flip-inline] dark:border-neutral-700 dark:bg-neutral-900 [&:popover-open]:flex"
    >
      <MenuItems mainPopoverId={props.mainPopoverId} items={props.items} />
    </div>
  );
};

export const TableContextMenu = (props: TableContextMenuProps) => {
  const $handle = TableHandle(props.handle);

  const contextMenuItems = createContextMenuItems({
    handle: props.handle,
    $handle,
  });

  const popoverId = createUniqueId();

  let trigger: HTMLDivElement | undefined;
  let mainMenu: HTMLDivElement | undefined;

  const closeMainMenu = () => {
    if (!mainMenu) {
      throw new Error("MainMenu can't be undefined.");
    }

    hidePopoverIfOpen(mainMenu, { instant: true });
  };

  const unsubscribeContextMenuOpen = props.handle.contextMenuOpen.subscribe((contextMenuOpen) => {
    if (!contextMenuOpen) {
      closeMainMenu();
    }
  });

  const unsubscribeContextMenuMove = props.handle.onContextMenuMove(() => {
    if (!trigger) {
      throw new Error("Trigger can't be undefined.");
    }

    closeMainMenu();

    finishTransitions(trigger, { subtree: true });
  });

  onCleanup(() => {
    unsubscribeContextMenuOpen();
    unsubscribeContextMenuMove();
  });

  return (
    <div
      hidden={!contextMenuItems.some((item) => isItemAvailable(item))}
      class="z-20 inline-flex justify-center overflow-visible bg-transparent"
    >
      <div
        ref={trigger}
        class="group size-3 leading-0 transition-all hover:size-5 [&:has(+_[popover]:popover-open)]:size-5"
      >
        <button
          type="button"
          class="btn-primary-solid size-full rounded-full"
          commandfor={popoverId}
          command="toggle-popover"
        >
          <Icon
            name="Gear"
            title="Table options"
            class="inline-block size-3 opacity-0 transition-opacity group-hover:opacity-100 [div:has(+_[popover]:popover-open)_&]:opacity-100"
          />
        </button>
      </div>

      <Menu
        ref={mainMenu}
        mainPopoverId={popoverId}
        popoverId={popoverId}
        items={contextMenuItems}
      />
    </div>
  );
};
