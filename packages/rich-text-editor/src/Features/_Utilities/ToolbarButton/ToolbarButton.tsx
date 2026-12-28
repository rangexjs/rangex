import type { JSX } from "@solidjs/web";
import { Show } from "solid-js";

import { Icon } from "#ui";

export interface ToolbarButtonProps {
  ref?: (element: HTMLButtonElement) => void;
  checked?: boolean;
  disabled?: boolean;
  hasChevron?: boolean;
  class?: JSX.ClassValue;
  commandfor?: string;
  command?: JSX.ButtonHTMLAttributes<HTMLButtonElement>["command"];
  style?: JSX.CSSProperties;
  onClick?: (event: MouseEvent) => void;
  onKeyDown?: (event: KeyboardEvent) => void;
  "aria-pressed"?: JSX.ButtonHTMLAttributes<HTMLButtonElement>["aria-pressed"];
  "aria-expanded"?: JSX.ButtonHTMLAttributes<HTMLButtonElement>["aria-expanded"];
  children: JSX.Element;
}

/*
 * A disabled button only gets `aria-disabled`, so it keeps the focus when it becomes disabled while it's focused.
 */
export const ToolbarButton = (props: ToolbarButtonProps) => {
  const onClick = (event: MouseEvent) => {
    if (props.disabled) {
      // Stops the button's command too
      event.preventDefault();
      return;
    }

    props.onClick?.(event);
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (props.disabled) {
      return;
    }

    props.onKeyDown?.(event);
  };

  return (
    <button
      ref={(el) => props.ref?.(el)}
      type="button"
      onClick={onClick}
      onKeyDown={onKeyDown}
      aria-disabled={`${!!props.disabled}`}
      class={["toolbar-button", props.class]}
      commandfor={props.commandfor}
      command={props.command}
      style={props.style}
      aria-pressed={props["aria-pressed"]}
      aria-expanded={props["aria-expanded"]}
      data-checked={`${!!props.checked}`}
    >
      <span class="inline-flex items-center">{props.children}</span>
      <Show when={props.hasChevron}>
        <Icon name="CaretDown" class="size-2" />
      </Show>
    </button>
  );
};
