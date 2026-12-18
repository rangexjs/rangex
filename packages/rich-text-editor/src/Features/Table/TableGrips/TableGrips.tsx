import { createUniqueId, onCleanup } from "solid-js";

import { Icon, IconName } from "#ui";
import { hidePopoverIfOpen } from "#utilities";

import type { TableGripProps } from "./TableGrips-types";

const gripLabel = {
  row: "Drag to move, click to open row options",
  col: "Drag to move, click to open column options",
} as const;

export const TableGrip = (props: TableGripProps) => {
  const popoverId = createUniqueId();

  let subMenu: HTMLDivElement | undefined;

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

  onCleanup(() => {
    unsubscribeGripsOpen();
  });

  // TODO: Bring (or copy) certain functionalities from TableContextMenu to the grip's menu.
  const onClick = () => {
    // Not implemented yet
  };

  const onDragStart = (event: DragEvent) => {
    props.handle.gripDragStart({ axis: props.axis, dragEvent: event });
  };

  const iconName = (): IconName =>
    ({ row: "DotsSixVertical", col: "DotsSixHorizontal" } as const)[props.axis];

  return (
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
          "rounded-lg border border-neutral-200 bg-white p-2 text-xs text-neutral-500 shadow-xs dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400",
          {
            "[position-area:left_span-all] [position-try:flip-inline]": props.axis === "row",
            "[position-area:top_span-all] [position-try:flip-block]": props.axis === "col",
          },
        ]}
      >
        Coming soon
      </div>
    </span>
  );
};
