import type { BindDerivedStateParams, WritableState } from "#utilities";

import type { CreateAdapterParams } from "../_Utilities";

export type OnSetEnabledCallbackFn = (enabled: boolean) => void;

export interface ReadOnlyConfigPortProps {
  readonly initialEnabled: boolean;

  bindEnabled(params: BindDerivedStateParams<boolean>): () => void;

  onSetEnabled(callback: OnSetEnabledCallbackFn): () => void;
}

export interface ReadOnlyConfigPort extends ReadOnlyConfigPortProps {}

export interface ReadOnlyPublicPortProps {
  readonly enabled: WritableState<boolean>;
}

export interface ReadOnlyPublicPort extends ReadOnlyPublicPortProps {}

export interface ReadOnlyAdapter {
  configPort: ReadOnlyConfigPort;
  publicPort: ReadOnlyPublicPort;
}

export interface ReadOnlySettings {
  initialEnabled?: boolean;
}

export interface CreateReadOnlyAdapterParams extends CreateAdapterParams<ReadOnlySettings> {}

export interface CreateReadOnlyAdapterResult extends ReadOnlyAdapter {}
