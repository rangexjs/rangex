import type { TableAxis, TableInsertDeleteAction } from "@rangex/editor/table";
import { TableHandle } from "@rangex/solid";
import { createUniqueId, For, onCleanup, Show } from "solid-js";

import { Icon, IconName } from "#ui";
import { finishTransitions, hidePopoverIfOpen, onOutsidePointerDown } from "#utilities";

import { TableActionButton } from "../TableActionButton";
import { getHeaderColumnInfo, getInsertDeleteInfo } from "../TableActionInfo";
import type { TableGripProps } from "./TableGrips-types";

const gripLabel = {
  row: "Drag to move, click to open row options",
  col: "Drag to move, click to open column options",
} as const;

const insertDeleteActions: Record<TableAxis, TableInsertDeleteAction[]> = {
  row: ["insertRowAbove", "insertRowBelow", "deleteRow"],
  col: ["insertColumnLeft", "insertColumnRight", "deleteColumn"],
};

const insertDeleteLabel: Record<TableInsertDeleteAction, string> = {
  insertRowAbove: "Insert row above",
  insertRowBelow: "Insert row below",
  insertColumnLeft: "Insert column left",
  insertColumnRight: "Insert column right",
  deleteRow: "Delete row",
  deleteColumn: "Delete column",
};

export const TableGrip = (props: TableGripProps) => {
  const $handle = TableHandle(props.handle);

  const popoverId = createUniqueId();

  let grip: HTMLSpanElement | undefined;
  let subMenu: HTMLDivElement | undefined;
  let outsidePointerDownController: AbortController | null = null;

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

  const onClick = () => {
    props.handle.gripSelect({ axis: props.axis });
  };

  const onDragStart = (event: DragEvent) => {
    props.handle.gripDragStart({ axis: props.axis, dragEvent: event });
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

  const onHeaderColumnClick = () => {
    const isHeader = !$handle.headerColumn().checked;

    props.handle.changeHeaderColumn(isHeader);
  };

  const iconName = (): IconName =>
    ({ row: "DotsSixVertical", col: "DotsSixHorizontal" } as const)[props.axis];

  return (
    <span
      ref={(el) => {
        grip = el;
      }}
      class={[
        "absolute top-1/2 left-1/2 -translate-1/2",
        "overflow-visible bg-neutral-500",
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
          "absolute top-1/2 left-1/2 -translate-1/2",
          "btn-neutral-solid rounded-sm opacity-0 hover:opacity-100 [&:has(+_[popover]:popover-open)]:opacity-100",
          {
            "px-0.5 py-1": props.axis === "row",
            "px-1 py-0.5": props.axis === "col",
          },
        ]}
        onClick={onClick}
        onDragStart={onDragStart}
      >
        <Icon name={iconName()} class={["size-3"]} />
      </button>

      <div
        ref={(el) => {
          subMenu = el;
        }}
        id={popoverId}
        popover="auto"
        class={[
          "flex-col gap-0.5 rounded-lg border border-neutral-300 bg-white p-1 shadow-sm dark:border-neutral-700 dark:bg-neutral-900 [&:popover-open]:flex",
          {
            "[position-area:left_span-all] [position-try:flip-inline]": props.axis === "row",
            "[position-area:top_span-all] [position-try:flip-block]": props.axis === "col",
          },
        ]}
        onToggle={onSubMenuToggle}
      >
        <For each={insertDeleteActions[props.axis]}>
          {(action) => (
            <TableActionButton
              mainPopoverId={popoverId}
              label={insertDeleteLabel[action]}
              disabled={() => $handle.insertDelete()[action].disabled}
              checked={() => $handle.insertDelete()[action].checked}
              info={() =>
                getInsertDeleteInfo({
                  action,
                  reason: $handle.insertDelete()[action].reason,
                  limits: props.limits,
                })
              }
              onClick={() => props.handle.changeInsertDelete(action)}
            />
          )}
        </For>

        <Show when={props.axis === "col" && $handle.headerColumn().reason !== "notFirstColumn"}>
          <TableActionButton
            mainPopoverId={popoverId}
            label="Header column"
            disabled={() => $handle.headerColumn().disabled}
            checked={() => $handle.headerColumn().checked}
            info={() => getHeaderColumnInfo({ reason: $handle.headerColumn().reason })}
            onClick={onHeaderColumnClick}
          />
        </Show>
      </div>
    </span>
  );
};
