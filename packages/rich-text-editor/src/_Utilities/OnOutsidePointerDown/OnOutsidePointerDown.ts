interface OnOutsidePointerDownParams {
  elements: HTMLElement[];
  callback: () => void;
  signal: AbortSignal;
}

/*
 * Calls `callback` on every pointerdown outside all of `elements`, until `signal` aborts. Each element marks the
 * events inside it while capturing, so it works inside a closed shadow root too.
 */
export const onOutsidePointerDown = ({
  elements,
  callback,
  signal,
}: OnOutsidePointerDownParams) => {
  const insideEvents = new WeakSet<Event>();

  for (const element of elements) {
    element.addEventListener("pointerdown", (event) => insideEvents.add(event), {
      capture: true,
      signal,
    });
  }

  document.addEventListener(
    "pointerdown",
    (event) => {
      if (insideEvents.has(event)) {
        return;
      }

      callback();
    },
    { signal },
  );
};
