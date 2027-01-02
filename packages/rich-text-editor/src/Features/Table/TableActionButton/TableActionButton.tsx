import type { JSX } from "@solidjs/web";

import { Icon, type IconName } from "#ui";

export interface TableActionButtonProps {
  label: string;
  icon: IconName;
  class?: JSX.ClassValue;
  disabled: () => boolean;
  checked: () => boolean | undefined;
  onClick: (event: MouseEvent) => void;
}

export const TableActionButton = (props: TableActionButtonProps) => {
  return (
    <button
      type="button"
      class={[
        "btn-neutral-ghost flex w-full items-center gap-1.5 rounded-sm p-1 text-start text-sm font-medium whitespace-nowrap",
        props.class,
      ]}
      data-checked={`${!!props.checked()}`}
      onClick={props.onClick}
      disabled={props.disabled()}
    >
      <Icon name={props.icon} class="size-4 shrink-0" />
      {props.label}
    </button>
  );
};
