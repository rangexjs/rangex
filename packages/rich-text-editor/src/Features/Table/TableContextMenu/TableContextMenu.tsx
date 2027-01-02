import { ReadOnly, TableHandle } from "@rangex/solid";
import { createSignal, createUniqueId, onCleanup } from "solid-js";

import { Icon } from "#ui";
import { finishTransitions, hidePopoverIfOpen } from "#utilities";

import { isTableMenuGroupAvailable, TableMenu } from "../TableMenu";
import { createContextMenu } from "./ContextMenuItems";
import type { TableContextMenuProps } from "./TableContextMenu-types";

export const TableContextMenu = (props: TableContextMenuProps) => {
  const $handle = TableHandle(props.handle);
  const $readOnly = ReadOnly(props.editor.readOnly);

  const [openedByTouch, setOpenedByTouch] = createSignal(false);

  const menuGroups = createContextMenu({ handle: props.handle, $handle, openedByTouch });

  const isHidden = () =>
    !!$readOnly?.enabled() ||
    $handle.touchCellSelectionActive() ||
    !menuGroups.some((group) => isTableMenuGroupAvailable(group));

  const popoverId = createUniqueId();

  let contextMenu: HTMLDivElement | undefined;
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
    if (!contextMenu) {
      throw new Error("ContextMenu can't be undefined.");
    }

    closeMainMenu();

    finishTransitions(contextMenu, { subtree: true });
  });

  onCleanup(() => {
    unsubscribeContextMenuOpen();
    unsubscribeContextMenuMove();
  });

  const onMenuClose = () => {
    if (!mainMenu) {
      throw new Error("MainMenu can't be undefined.");
    }

    hidePopoverIfOpen(mainMenu);
  };

  const onPointerDown = (event: PointerEvent) => {
    setOpenedByTouch(event.pointerType !== "mouse");
  };

  return (
    <div
      ref={contextMenu}
      hidden={isHidden()}
      class="z-20 inline-flex justify-center overflow-visible bg-transparent"
      role="presentation"
      onMouseDown={(event) => event.preventDefault()}
    >
      <div class="group size-3 leading-0 transition-all hover:size-5 [&:has(+_[popover]:popover-open)]:size-5">
        <button
          type="button"
          class="relative size-full btn-primary-solid rounded-full pointer-coarse:before:absolute pointer-coarse:before:-inset-3"
          commandfor={popoverId}
          command="toggle-popover"
          onPointerDown={onPointerDown}
        >
          <Icon
            name="Gear"
            title="Table options"
            class="inline-block size-3 opacity-0 transition-opacity group-hover:opacity-100 [div:has(+_[popover]:popover-open)_&]:opacity-100"
          />
        </button>
      </div>

      <div
        ref={mainMenu}
        id={popoverId}
        popover="auto"
        class="max-h-[calc(100%-8px)] scrollbar-thin flex-col gap-0.5 overflow-y-auto rounded-lg border border-neutral-300 bg-white p-1 shadow-sm [position-area:right_span-all] [position-try:flip-inline] dark:border-neutral-700 dark:bg-neutral-900 [&:popover-open]:flex"
      >
        <TableMenu editor={props.editor} groups={menuGroups} onClose={onMenuClose} />
      </div>
    </div>
  );
};
