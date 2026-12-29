import type { JSX } from "@solidjs/web";
import { createUniqueId } from "solid-js";

import { Icon } from "#ui";
import { isKeyboardClick } from "#utilities";

interface FixedPosModalProps {
  ref?: (element: HTMLDialogElement) => void;
  id: string;
  title: string;
  children: JSX.Element;
  onToggle?: (event: ToggleEvent) => void;
  onClose?: (event: Event) => void;
  onKeyboardClose?: () => void;
}

export const FixedPosModal = (props: FixedPosModalProps) => {
  const headingId = createUniqueId();

  let modal: HTMLDialogElement | undefined;

  const closeByKeyboard = () => {
    if (!modal) {
      throw new Error("Modal can't be undefined.");
    }

    modal.close();

    props.onKeyboardClose?.();
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Escape") {
      return;
    }

    event.preventDefault();
    // The focus is back in the toolbar already, which would handle this press too
    event.stopPropagation();

    closeByKeyboard();
  };

  const onCloseButtonClick = (event: MouseEvent) => {
    if (isKeyboardClick(event)) {
      closeByKeyboard();
    }
  };

  return (
    <dialog
      ref={(el) => {
        modal = el;
        props.ref?.(el);
      }}
      id={props.id}
      aria-labelledby={headingId}
      closedby="any"
      class="inset-0 m-auto w-full max-w-80 rounded-lg border border-neutral-300 bg-white p-2 shadow-md dark:border-neutral-700 dark:bg-neutral-900"
      onToggle={props.onToggle}
      onClose={props.onClose}
      onKeyDown={onKeyDown}
    >
      <div class="mb-2 flex items-center justify-between">
        <h2 id={headingId} class="text-sm font-bold text-neutral-700 dark:text-neutral-200">
          {props.title}
        </h2>
        <button
          type="button"
          commandfor={props.id}
          command="close"
          onClick={onCloseButtonClick}
          class="cursor-pointer p-1 text-neutral-700 hover:text-neutral-900 dark:text-neutral-200 dark:hover:text-white"
        >
          <Icon name="X" title="Close" class="size-3" />
        </button>
      </div>
      <hr class="mb-2 h-0.5 rounded-sm border-0 bg-neutral-200 dark:bg-neutral-800" />
      {props.children}
    </dialog>
  );
};
