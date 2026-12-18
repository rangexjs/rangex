import { isDeepEqual } from "../IsDeepEqual";
import type {
  ComputeStateFn,
  CreateDerivedStateParams,
  DerivedState,
  GetStateParams,
  OnDerivedStateUpdateCallbackFn,
} from "./CreateDerivedState-types";

/*
 * Creates a state computed by the compute function bind gives it. Each change of a source queues notifyIfChanged on the
 * scheduler: it computes the state, stores it and, only when it differs (isDeepEqual) from the stored one, notifies the
 * subscribers. Binding queues it once. get returns the stored state, so it only changes when the subscribers are
 * notified; get({ fresh: true }) runs compute instead, without storing the result. compute gets the same params, so a
 * state derived from another one passes them on to its get. refresh computes it with fresh params right away, stores it
 * and notifies the subscribers synchronously when it changed. Subscribing doesn't replay the current state.
 */
export const createDerivedState = <State>({
  initialState,
  scheduler,
}: CreateDerivedStateParams<State>): DerivedState<State> => {
  const listeners = new Set<OnDerivedStateUpdateCallbackFn<State>>();

  let compute: ComputeStateFn<State> | null = null;
  let notifiedState = initialState;

  const notifyIfChanged = (params: GetStateParams) => {
    if (!compute) {
      return;
    }

    const state = compute(params);

    if (isDeepEqual(notifiedState, state)) {
      return;
    }

    notifiedState = state;

    for (const listener of listeners) {
      listener(state);
    }
  };

  const notifyQueued = () => {
    notifyIfChanged({ fresh: false });
  };

  const derivedState: DerivedState<State> = {
    get(params) {
      if (!compute || !params?.fresh) {
        return notifiedState;
      }

      const state = compute(params);

      return state;
    },

    refresh() {
      notifyIfChanged({ fresh: true });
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
          scheduler.queue(notifyQueued);
        }),
      );

      scheduler.queue(notifyQueued);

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
