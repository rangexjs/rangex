import type { Scheduler } from "../CreateScheduler";

export type ComputeStateFn<State> = () => State;

export type OnDerivedStateUpdateCallbackFn<State> = (state: State) => void;

export interface DerivedStateSource {
  subscribe(callback: () => void): () => void;
}

export interface CreateDerivedStateParams<State> {
  initialState: State;
  scheduler: Scheduler;
}

export interface BindDerivedStateParams<State> {
  compute: ComputeStateFn<State>;
  sources: DerivedStateSource[];
}

export interface DerivedState<State> extends DerivedStateSource {
  get(): State;
  subscribe(callback: OnDerivedStateUpdateCallbackFn<State>): () => void;
  bind(params: BindDerivedStateParams<State>): () => void;
}
