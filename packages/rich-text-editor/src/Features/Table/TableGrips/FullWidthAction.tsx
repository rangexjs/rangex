import type { TablePublicHandle } from "@rangex/editor/table";
import type { ReactiveTableHandle } from "@rangex/solid";
import { createUniqueId } from "solid-js";

import { Icon } from "#ui";

import { TableActionButton } from "../TableActionButton";

export interface FullWidthActionProps {
  handle: TablePublicHandle;
  $handle: ReactiveTableHandle;
}

/** Toggles the table's full width and closes the grip's menu, with a button on it that opens its explanation. */
export const FullWidthAction = (props: FullWidthActionProps) => {
  const infoPopoverId = createUniqueId();

  const isFullWidth = () => props.$handle.widthMode() === "full";

  const onFullWidthClick = () => {
    // Unlocking closes the grip's menu at once, so it doesn't move along with the resized table
    props.handle.lockedGrip.set(null);

    props.handle.widthMode.set(isFullWidth() ? "exact" : "full");
  };

  return (
    <div class="relative">
      <TableActionButton
        label="Full width table"
        icon="ArrowsOutLineHorizontal"
        class="pr-8"
        disabled={() => false}
        checked={isFullWidth}
        onClick={onFullWidthClick}
      />

      <button
        type="button"
        commandfor={infoPopoverId}
        command="toggle-popover"
        class="btn-table-item absolute top-1/2 right-1 flex -translate-y-1/2 items-center justify-center rounded-sm p-0.5"
        aria-label="About full width table"
      >
        <Icon name="Info" class="size-4" />
      </button>

      <div
        id={infoPopoverId}
        popover="auto"
        class="w-60 space-y-2 rounded-lg border border-neutral-200 bg-white p-2 text-xs text-neutral-500 shadow-sm [position-area:right_span-bottom] [position-try:flip-inline] dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-400"
      >
        <p>
          Set your column widths, then turn this on to fill the available space. Columns won't get
          narrower than the widths you set.
        </p>
        <p>Resizing the table can turn this off.</p>
        <p>
          <span class="font-bold">Tip:</span> Hold Shift and drag the last column's right border to
          resize all columns together.
        </p>
      </div>
    </div>
  );
};
