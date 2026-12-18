export type ProviderFn = (...params: never[]) => unknown;

export interface Provider<Fn extends ProviderFn> {
  register(provider: Fn): void;
  call(...params: Parameters<Fn>): ReturnType<Fn>;
}
