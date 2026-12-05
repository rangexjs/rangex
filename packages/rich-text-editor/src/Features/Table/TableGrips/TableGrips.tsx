import type { TableGripAxis, TablePublicPort } from "@rangex/editor/table";
import { FloatingPortal } from "@rangex/solid";
import { createUniqueId, onCleanup } from "solid-js";

import { useEditorContext } from "#context";
import { Icon, IconName } from "#ui";

interface GripProps {
  table: TablePublicPort;
  mount: HTMLElement;
  axis: TableGripAxis;
  label: string;
}

const Grip = (props: GripProps) => {
  const popoverId = createUniqueId();

  let subMenu: HTMLDivElement | undefined;

  const closeSubMenu = () => {
    if (!subMenu) {
      throw new Error("SubMenu can't be undefined.");
    }

    if (subMenu.matches(":popover-open")) {
      // Force a synchronous reflow before hiding — otherwise the popover can
      // briefly animate from a stale, not-yet-committed style.
      // oxlint-disable-next-line no-unused-expressions -- Reading offsetHeight forces a synchronous reflow
      subMenu.offsetHeight;
      subMenu.hidePopover();
    }
  };

  const unsubscribeGripsToggle = props.table.onGripsToggle(() => {
    if (!props.table.gripsOpen) {
      closeSubMenu();
    }
  });

  onCleanup(() => {
    unsubscribeGripsToggle();
  });

  // TODO: Bring (or copy) certain functionalities from TableContextMenu to the grip's menu.
  const onClick = () => {
    // Not implemented yet
  };

  const onDragStart = (event: DragEvent) => {
    props.table.gripDragStart({ axis: props.axis, dragEvent: event });
  };

  const iconName = (): IconName =>
    ({ row: "DotsSixVertical", col: "DotsSixHorizontal" } as const)[props.axis];

  return (
    <FloatingPortal mount={props.mount} class="shadow-md shadow-neutral-900">
      <span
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
          aria-label={props.label}
          title={props.label}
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
            // TODO: Remove once the grip's menu has items.
            "hidden!",
            "rounded-lg border border-neutral-200 bg-white p-2 text-xs text-neutral-500 shadow-xs [position-area:bottom_span-right] dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400",
          ]}
        >
          No items yet
        </div>
      </span>
    </FloatingPortal>
  );
};

export const TableGrips = () => {
  const editor = useEditorContext();
  const { table } = editor;

  if (!table) {
    throw new Error("Table can't be undefined.");
  }

  return (
    <>
      <Grip
        table={table}
        mount={table.rowGripEl}
        axis="row"
        label="Drag to move, click to open row options"
      />
      <Grip
        table={table}
        mount={table.colGripEl}
        axis="col"
        label="Drag to move, click to open column options"
      />
    </>
  );
};
