import type { RangeXEditor } from "@rangex/editor";
import { ReadOnly } from "@rangex/solid";

import { Icon, type IconName } from "#ui";

interface TableTouchCellSelectIndicatorProps {
  editor: RangeXEditor;
  isCurrent: boolean;
}

/*
 * Covers a TableCell while cells are being selected, showing whether tapping it selects up to it or cancels.
 */
export const TableTouchCellSelectIndicator = (props: TableTouchCellSelectIndicatorProps) => {
  const $readOnly = ReadOnly(props.editor.readOnly);

  const iconName = (): IconName => (props.isCurrent ? "SelectionSlash" : "SelectionPlus");

  return (
    <div
      hidden={!!$readOnly?.enabled()}
      class="flex size-full items-center justify-center bg-neutral-200/60 dark:bg-neutral-900/60"
    >
      <span
        class={[
          "rounded-sm bg-neutral-100 p-1 dark:bg-neutral-900",
          {
            "text-amber-600 dark:text-amber-500": props.isCurrent,
            "text-primary-500 dark:text-primary-600": !props.isCurrent,
          },
        ]}
      >
        <Icon name={iconName()} class="size-5" />
      </span>
    </div>
  );
};
