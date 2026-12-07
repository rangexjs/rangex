import { createSignal, onCleanup } from "solid-js";

interface CreateDebouncerOptions {
  delayInMs: number;
}

/** Delays a callback until calls stop for `delayInMs`; `isScheduled` is true from the first call until the callback has run. */
export const createDebouncer = (options: CreateDebouncerOptions) => {
  let id: number | undefined;
  let pendingCallback: (() => void) | undefined;

  const [isScheduled, setIsScheduled] = createSignal(false);

  const run = () => {
    clearTimeout(id);

    const callback = pendingCallback;
    pendingCallback = undefined;

    try {
      callback?.();
    } finally {
      setIsScheduled(false);
    }
  };

  const schedule = (callback: () => void) => {
    setIsScheduled(true);
    clearTimeout(id);

    pendingCallback = callback;
    id = setTimeout(() => run(), options.delayInMs);
  };

  /** Runs the scheduled callback right away, if there is one. */
  const flush = () => {
    if (!pendingCallback) {
      return;
    }

    run();
  };

  onCleanup(() => {
    clearTimeout(id);
  });

  return { isScheduled, schedule, flush };
};
