import type { JSX } from "@solidjs/web";

interface ColorDialogProps {
  ref?: HTMLDialogElement;
  id: string;
  label: string;
  isModal: boolean;
  onToggle: (event: ToggleEvent) => void;
  children: JSX.Element;
}

/**
 * Can be opened both as a popover and as a modal.
 */
export const ColorDialog = (props: ColorDialogProps) => {
  return (
    <dialog
      ref={props.ref}
      id={props.id}
      popover="auto"
      closedby="any"
      aria-label={props.label}
      onToggle={props.onToggle}
      class={[
        "overflow-x-clip rounded-md border border-neutral-200 bg-white p-2 shadow-md dark:border-neutral-700 dark:bg-neutral-900",
        {
          "mt-1 [position-area:center_bottom]": !props.isModal,
          "inset-0 m-auto max-w-full overscroll-contain": props.isModal,
        },
      ]}
    >
      {props.children}
    </dialog>
  );
};
