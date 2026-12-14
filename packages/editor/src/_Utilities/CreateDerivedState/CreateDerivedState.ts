import { isDeepEqual } from "../IsDeepEqual";
import type {
  ComputeStateFn,
  CreateDerivedStateParams,
  DerivedState,
  OnDerivedStateUpdateCallbackFn,
} from "./CreateDerivedState-types";

/*
 * Creates a state that is computed on every read: get runs compute synchronously, or returns the initial state until
 * bind gives it one. Once bound, each change of a source queues notifyIfChanged on the scheduler: it computes the state and,
 * only when it differs (isDeepEqual) from the last notified one, notifies the subscribers. Binding queues it once.
 * Subscribing doesn't replay the current state.
 */
export const createDerivedState = <State>({
  initialState,
  scheduler,
}: CreateDerivedStateParams<State>): DerivedState<State> => {
  const listeners = new Set<OnDerivedStateUpdateCallbackFn<State>>();

  let compute: ComputeStateFn<State> | null = null;
  let notifiedState = initialState;

  const notifyIfChanged = () => {
    if (!compute) {
      return;
    }

    const state = compute();

    if (isDeepEqual(notifiedState, state)) {
      return;
    }

    notifiedState = state;

    for (const listener of listeners) {
      listener(state);
    }
  };

  const derivedState: DerivedState<State> = {
    get() {
      if (!compute) {
        return initialState;
      }

      const state = compute();

      return state;
    },

    subscribe(callback) {
      listeners.add(callback);
      return () => listeners.delete(callback);
    },

    bind({ compute: computeState, sources }) {
      if (compute) {
        throw new Error("DerivedState is already bound.");
      }

      compute = computeState;

      const unsubscribes = sources.map((source) =>
        source.subscribe(() => {
          scheduler.queue(notifyIfChanged);
        }),
      );

      scheduler.queue(notifyIfChanged);

      return () => {
        for (const unsubscribe of unsubscribes) {
          unsubscribe();
        }

        compute = null;
        notifiedState = initialState;
      };
    },
  };

  return derivedState;
};
