import type { Scheduler } from "../CreateScheduler";

export type ComputeStateFn<State> = (params: GetStateParams) => State;

export type OnDerivedStateUpdateCallbackFn<State> = (state: State) => void;

export interface GetStateParams {
  fresh?: boolean;
}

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
  get(params?: GetStateParams): State;
  refresh(): void;
  subscribe(callback: OnDerivedStateUpdateCallbackFn<State>): () => void;
  bind(params: BindDerivedStateParams<State>): () => void;
}
