import { ReadOnly, TableHandle } from "@rangex/solid";
import { createUniqueId, onCleanup } from "solid-js";

import { Icon, IconName } from "#ui";
import { finishTransitions, hidePopoverIfOpen, onOutsidePointerDown } from "#utilities";

import { TableMenu } from "../TableMenu";
import { createColGripMenu, createRowGripMenu } from "./GripMenuItems";
import type { TableGripProps } from "./TableGrips-types";

const gripLabel = {
  row: "Drag to move, click to open row options",
  col: "Drag to move, click to open column options",
} as const;

// Moves the grip 8px out of the table on touch devices, otherwise its touch area covers the start of the text, and iOS
// can't drag the caret there. The grip is centered, so it only moves by half of the margin.
const touchOffset = { row: "pointer-coarse:mr-4", col: "pointer-coarse:mb-4" } as const;

const createGripMenu = { row: createRowGripMenu, col: createColGripMenu } as const;

export const TableGrip = (props: TableGripProps) => {
  const $handle = TableHandle(props.handle);
  const $readOnly = ReadOnly(props.editor.readOnly);

  const menuGroups = createGripMenu[props.axis]({ handle: props.handle, $handle });

  const popoverId = createUniqueId();

  let grip: HTMLSpanElement | undefined;
  let subMenu: HTMLDivElement | undefined;
  let outsidePointerDownController: AbortController | null = null;
  let pointerType = "";
  let isPointerPressed = false;

  const closeSubMenu = () => {
    if (!subMenu) {
      throw new Error("SubMenu can't be undefined.");
    }

    hidePopoverIfOpen(subMenu, { instant: true });
  };

  const unsubscribeGripsOpen = props.handle.gripsOpen.subscribe((gripsOpen) => {
    if (!gripsOpen) {
      closeSubMenu();
    }
  });

  const unsubscribeLockedGrip = props.handle.lockedGrip.subscribe((lockedGrip) => {
    if (lockedGrip !== props.axis) {
      closeSubMenu();
    }
  });

  const unsubscribeGripMove = props.handle.onGripMove(({ axis }) => {
    if (axis !== props.axis) {
      return;
    }

    if (!grip) {
      throw new Error("Grip can't be undefined.");
    }

    closeSubMenu();

    finishTransitions(grip, { subtree: true });
  });

  onCleanup(() => {
    unsubscribeGripsOpen();
    unsubscribeLockedGrip();
    unsubscribeGripMove();
    outsidePointerDownController?.abort();
  });

  const onPointerDown = (event: PointerEvent) => {
    pointerType = event.pointerType;
    isPointerPressed = true;
  };

  const onPointerRelease = () => {
    isPointerPressed = false;
  };

  // mousedown moves the focus to the grip, which closes the virtual keyboard, but it can also start a drag:
  // - Tap: pointerdown, pointerup, mousedown, click. Preventing mousedown keeps the focus in the text. Preventing
  //   pointerdown isn't enough: iOS can still send the mousedown.
  // - Mouse drag: pointerdown, mousedown, dragstart. Preventing mousedown blocks the drag.
  // - Long press on iOS: pointerdown, mousedown, dragstart. Preventing mousedown blocks the drag here too.
  // So it's only prevented once the pointer is released.
  const onMouseDown = (event: MouseEvent) => {
    if (!isPointerPressed) {
      event.preventDefault();
    }
  };

  const onClick = () => {
    props.handle.gripSelect({ axis: props.axis });
  };

  const onDragStart = (event: DragEvent) => {
    props.handle.gripDragStart({ axis: props.axis, dragEvent: event });
  };

  // Lets the user undo the move with the keyboard. With touch or a pen, it would open the virtual keyboard.
  const onDragEnd = () => {
    if (pointerType === "mouse") {
      props.editor.selection.focus({});
    }
  };

  const onMenuClose = () => {
    if (!subMenu) {
      throw new Error("SubMenu can't be undefined.");
    }

    hidePopoverIfOpen(subMenu);
  };

  const onSubMenuToggle = (event: ToggleEvent) => {
    outsidePointerDownController?.abort();
    outsidePointerDownController = null;

    if (event.newState === "open") {
      if (!grip || !subMenu) {
        throw new Error("Grip and subMenu can't be undefined.");
      }

      outsidePointerDownController = new AbortController();

      const openSubMenu = subMenu;

      onOutsidePointerDown({
        elements: [grip],
        callback: () => hidePopoverIfOpen(openSubMenu),
        signal: outsidePointerDownController.signal,
      });

      props.handle.lockedGrip.set(props.axis);

      return;
    }

    props.handle.lockedGrip.set(null);
  };

  const iconName = (): IconName =>
    ({ row: "DotsSixVertical", col: "DotsSixHorizontal" } as const)[props.axis];

  return (
    <span
      ref={(el) => {
        grip = el;
      }}
      hidden={!!$readOnly?.enabled() || $handle.touchCellSelectionActive()}
      class={[
        "absolute inset-0 [place-self:unsafe_center]",
        "overflow-visible bg-neutral-500",
        touchOffset[props.axis],
        {
          "h-4 w-0.75": props.axis === "row",
          "h-0.75 w-4": props.axis === "col",
        },
      ]}
    >
      <button
        type="button"
        commandfor={popoverId}
        command="toggle-popover"
        draggable="true"
        aria-label={gripLabel[props.axis]}
        title={gripLabel[props.axis]}
        class={[
          "absolute inset-0 [place-self:unsafe_center]",
          "btn-neutral-solid rounded-sm opacity-0 hover:opacity-100 pointer-coarse:opacity-100 pointer-coarse:before:absolute pointer-coarse:before:-inset-2 [&:has(+_[popover]:popover-open)]:opacity-100",
          {
            "px-0.5 py-1": props.axis === "row",
            "px-1 py-0.5": props.axis === "col",
          },
        ]}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerRelease}
        onPointerCancel={onPointerRelease}
        onMouseDown={onMouseDown}
        onClick={onClick}
        onDragStart={onDragStart}
        onDragEnd={onDragEnd}
      >
        <Icon name={iconName()} class={["size-3"]} />
      </button>

      <div
        ref={(el) => {
          subMenu = el;
        }}
        id={popoverId}
        popover="auto"
        role="presentation"
        class={[
          "scrollbar-thin flex-col gap-0.5 overflow-y-auto rounded-lg border border-neutral-300 bg-white p-1 shadow-sm dark:border-neutral-700 dark:bg-neutral-900 [&:popover-open]:flex",
          {
            "max-h-[calc(100%-8px)] [position-area:left_span-all] [position-try:flip-inline]":
              props.axis === "row",
            "max-h-[max(180px,100%-8px)] [position-area:top_span-all] [position-try:flip-block]":
              props.axis === "col",
          },
        ]}
        onMouseDown={(event) => event.preventDefault()}
        onToggle={onSubMenuToggle}
      >
        <TableMenu editor={props.editor} groups={menuGroups} onClose={onMenuClose} />
      </div>
    </span>
  );
};
