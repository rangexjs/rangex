import type { Provider, ProviderFn } from "./CreateProvider-types";

/*
 * Creates a slot for one function that is registered later: register stores it, replacing the previous one, and call
 * runs it with the given parameters. Calling before anything is registered throws, naming the provider.
 */
export const createProvider = <Fn extends ProviderFn>(name: string): Provider<Fn> => {
  let registeredProvider: Fn | null = null;

  const provider: Provider<Fn> = {
    register(fn) {
      registeredProvider = fn;
    },

    call(...params) {
      if (!registeredProvider) {
        throw new Error(`${name} provider wasn't registered.`);
      }

      const result = registeredProvider(...params) as ReturnType<Fn>;

      return result;
    },
  };

  return provider;
};
