import type { ReadableState } from "@rangex/editor";
import { type Accessor, createSignal, onCleanup } from "solid-js";

/*
 * Turns an editor state into a Solid accessor: it starts from the state's current value and follows its updates until
 * the owner is cleaned up.
 */
export const createStateAccessor = <State>(state: ReadableState<State>): Accessor<State> => {
  const [value, setValue] = createSignal<State>(() => state.get());

  const unsubscribe = state.subscribe((nextValue) => {
    setValue(() => nextValue);
  });

  onCleanup(() => {
    unsubscribe();
  });

  return value;
};
