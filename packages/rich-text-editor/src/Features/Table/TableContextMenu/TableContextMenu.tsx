import { TableHandle } from "@rangex/solid";
import { createUniqueId, For, onCleanup, Show } from "solid-js";

import { Icon } from "#ui";
import { assertNever, finishTransitions, hidePopoverIfOpen } from "#utilities";

import { TableActionButton } from "../TableActionButton";
import { type ContextMenuItem, createContextMenuItems, type SubmenuItem } from "./ContextMenuItems";
import type { TableContextMenuProps } from "./TableContextMenu-types";

/** Returns whether the item, or any item of its submenu, is available. */
const isItemAvailable = (item: ContextMenuItem): boolean => {
  if (item.type === "button") {
    const isAvailable = !item.disabled();

    return isAvailable;
  }

  if (item.type === "submenu") {
    const isAvailable = item.items.some((subItem) => isItemAvailable(subItem));

    return isAvailable;
  }

  return assertNever(item);
};

interface SubmenuTriggerProps extends Omit<SubmenuItem, "type"> {
  mainPopoverId: string;
}

const SubmenuTrigger = (props: SubmenuTriggerProps) => {
  const popoverId = createUniqueId();

  return (
    <div>
      <button
        type="button"
        commandfor={popoverId}
        command="toggle-popover"
        class="btn-menu-item flex w-full items-center justify-between gap-4 rounded-sm p-1 text-sm font-semibold whitespace-nowrap"
      >
        <span>{props.label}</span>
        <Icon
          name="CaretRight"
          class="size-2 shrink-0 text-neutral-700 hover:text-neutral-800 active:text-neutral-900 dark:text-neutral-200 dark:hover:text-neutral-100 dark:active:text-white"
        />
      </button>
      <Menu mainPopoverId={props.mainPopoverId} popoverId={popoverId} items={props.items} />
    </div>
  );
};

interface MenuProps {
  ref?: HTMLDivElement;
  mainPopoverId: string;
  popoverId: string;
  items: ContextMenuItem[];
}

const Menu = (props: MenuProps) => {
  return (
    <div
      ref={props.ref}
      id={props.popoverId}
      popover="auto"
      class="flex-col gap-0.5 rounded-lg border border-neutral-300 bg-white p-1 shadow-sm [position-area:right_span-all] [position-try:flip-inline] dark:border-neutral-700 dark:bg-neutral-900 [&:popover-open]:flex"
    >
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

          if (item.type === "submenu") {
            return (
              <Show when={isItemAvailable(item)}>
                <SubmenuTrigger mainPopoverId={props.mainPopoverId} {...item} />
              </Show>
            );
          }

          return assertNever(item);
        }}
      </For>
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
  let subMenu: HTMLDivElement | undefined;

  const closeNestedPopovers = () => {
    if (!subMenu) {
      throw new Error("SubMenu can't be undefined.");
    }

    hidePopoverIfOpen(subMenu, { instant: true });
  };

  const unsubscribeContextMenuOpen = props.handle.contextMenuOpen.subscribe((contextMenuOpen) => {
    if (!contextMenuOpen) {
      closeNestedPopovers();
    }
  });

  const unsubscribeContextMenuMove = props.handle.onContextMenuMove(() => {
    if (!trigger) {
      throw new Error("Trigger can't be undefined.");
    }

    closeNestedPopovers();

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
        ref={subMenu}
        mainPopoverId={popoverId}
        popoverId={popoverId}
        items={contextMenuItems}
      />
    </div>
  );
};
