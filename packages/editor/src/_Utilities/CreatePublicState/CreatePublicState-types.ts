import type { DerivedState, GetStateParams } from "../CreateDerivedState";

export type OnStateUpdateCallbackFn<State> = (state: State) => void;

export type SetStateFn<State> = (state: State) => void;

export interface ReadableState<State> {
  get(params?: GetStateParams): State;
  subscribe(callback: OnStateUpdateCallbackFn<State>): () => void;
}

export interface WritableState<State> extends ReadableState<State> {
  set: SetStateFn<State>;
}

export interface CreateReadableStateParams<State> {
  state: DerivedState<State>;
}

export interface CreateWritableStateParams<State> {
  state: DerivedState<State>;
  set: SetStateFn<State>;
}
