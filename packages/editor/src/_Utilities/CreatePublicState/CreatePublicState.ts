import { extendObjectProperties } from "../ExtendObjectProperties";
import type {
  CreateReadableStateParams,
  CreateWritableStateParams,
  ReadableState,
  WritableState,
} from "./CreatePublicState-types";

/*
 * Creates the public, read-only side of a derived state: get reads it, subscribe is notified with it when it changes.
 */
export const createReadableState = <State>({
  state,
}: CreateReadableStateParams<State>): ReadableState<State> => {
  const readableState: ReadableState<State> = {
    get(params) {
      const value = state.get(params);

      return value;
    },

    subscribe(callback) {
      const unsubscribe = state.subscribe(callback);

      return unsubscribe;
    },
  };

  return readableState;
};

/*
 * Creates the public side of a derived state that can be changed: get and subscribe read it, set hands the new value to
 * the given set function, which decides whether and how it's applied.
 */
export const createWritableState = <State>({
  state,
  set,
}: CreateWritableStateParams<State>): WritableState<State> => {
  const readableState = createReadableState({ state });

  const writableState: WritableState<State> = extendObjectProperties(readableState, {
    set(value: State) {
      set(value);
    },
  });

  return writableState;
};
