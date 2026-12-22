import type {
  IsolateSlottedElementEventsParams,
  IsolateSlottedElementEventsResult,
} from "./IsolateSlottedElementEvents-types";

const isolatedEventTypes = [
  "keydown",
  "beforeinput",
  "pointerdown",
  "paste",
  "copy",
  "cut",
] as const satisfies (keyof HTMLElementEventMap)[];

const stopPropagation = (event: Event) => {
  event.stopPropagation();
};

/*
 * Keeps the input events of the slotted element's UI (e.g. typing in its fields) from reaching the engine, which would
 * handle them as the editor's own. Returns a cleanup function.
 */
export const isolateSlottedElementEvents = ({
  slottedElement,
}: IsolateSlottedElementEventsParams): IsolateSlottedElementEventsResult => {
  const listenersController = new AbortController();
  const { signal } = listenersController;

  for (const type of isolatedEventTypes) {
    slottedElement.addEventListener(type, stopPropagation, { signal });
  }

  return () => {
    listenersController.abort();
  };
};
