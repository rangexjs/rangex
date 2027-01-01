import { onOutsidePointerDown } from "#utilities";

interface OnFieldOutsidePointerDownParams {
  field: HTMLElement;
  callback: () => void;
  signal: AbortSignal;
}

/*
 * Calls `callback` on every pointerdown outside `field`, until `signal` aborts. Inside the editor it's called while
 * capturing, before another element's own listener can move the focus.
 */
export const onFieldOutsidePointerDown = ({
  field,
  callback,
  signal,
}: OnFieldOutsidePointerDownParams) => {
  const onPointerDown = (event: Event) => {
    const { target } = event;

    if (target instanceof Node && field.contains(target)) {
      return;
    }

    callback();
  };

  const root = field.getRootNode();

  root.addEventListener("pointerdown", onPointerDown, { capture: true, signal });

  // The rest of the page is outside the editor's shadow root
  onOutsidePointerDown({ elements: [field], callback, signal });
};
