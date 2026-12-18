import {
  createDerivedState,
  createEmitter,
  createWritableState,
  extendObjectProperties,
} from "#utilities";

import type {
  CreateReadOnlyAdapterParams,
  CreateReadOnlyAdapterResult,
  OnSetEnabledCallbackFn,
  ReadOnlyConfigPort,
  ReadOnlyConfigPortProps,
  ReadOnlyPublicPort,
  ReadOnlyPublicPortProps,
} from "./ReadOnlyAdapter-types";

export const createReadOnlyAdapter = (
  ...params: CreateReadOnlyAdapterParams
): CreateReadOnlyAdapterResult => {
  const [{ initialEnabled = false }, { scheduler }] = params;

  // States
  const enabledState = createDerivedState({ initialState: false, scheduler });

  // CommandListeners
  const setEnabledEmitter = createEmitter<OnSetEnabledCallbackFn>();

  const enabled = createWritableState({
    state: enabledState,
    set: (value) => {
      setEnabledEmitter.emit(value);
    },
  });

  const configPort: ReadOnlyConfigPort = extendObjectProperties({}, {
    get initialEnabled() {
      return initialEnabled;
    },

    bindEnabled(params) {
      const unbind = enabledState.bind(params);

      return unbind;
    },

    onSetEnabled(callback) {
      return setEnabledEmitter.subscribe(callback);
    },
  } satisfies ReadOnlyConfigPortProps);

  const publicPort: ReadOnlyPublicPort = extendObjectProperties({}, {
    get enabled() {
      return enabled;
    },
  } satisfies ReadOnlyPublicPortProps);

  return { configPort, publicPort };
};
