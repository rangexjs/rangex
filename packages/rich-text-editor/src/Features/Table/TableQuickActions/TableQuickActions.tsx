import { ReadOnly, TableHandle } from "@rangex/solid";

import { ToggleButton } from "#ui";

import type { TableQuickActionsProps } from "./TableQuickActions-types";

export const TableQuickActions = (props: TableQuickActionsProps) => {
  const $handle = TableHandle(props.handle);
  const $readOnly = ReadOnly(props.editor.readOnly);

  const isFullWidth = () => $handle.widthMode() === "full";

  const onFullWidthToggle = () => {
    props.handle.widthMode.set(isFullWidth() ? "exact" : "full");
  };

  return (
    <label class="z-20 flex items-center gap-2 rounded-md border border-neutral-200 bg-white px-3 py-1.5 shadow-xs dark:border-neutral-700 dark:bg-neutral-900">
      <span class="text-xs font-medium whitespace-nowrap text-neutral-600 dark:text-neutral-300">
        Full width
      </span>
      <ToggleButton
        checked={isFullWidth()}
        label="Full width"
        disabled={$readOnly?.isEnabled()}
        onClick={onFullWidthToggle}
      />
    </label>
  );
};
