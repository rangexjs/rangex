import type { BlockComponent } from "@rangex/core";

import type { EmbedAttrsShape } from "#components/Embed";

import type {
  BlockResize,
  CreateAdapterParams,
  HandleElementContext,
  RegisterElementCallbackFn,
  ValidateDOMAttrsConfigPort,
  ValidateDOMAttrsPublicPort,
} from "../_Utilities";
import type { EmbedConfigHandle, EmbedPublicHandle } from "./CreateEmbedHandle";

export type QuickActionsElementContext = HandleElementContext<EmbedPublicHandle>;

export type RegisterQuickActionsElementCallbackFn =
  RegisterElementCallbackFn<QuickActionsElementContext>;

export interface EmbedConfigPortProps {
  readonly blockResize: BlockResize;
  readonly captionPlaceholder: string;

  createHandle(component: BlockComponent): EmbedConfigHandle;
}

export interface EmbedConfigPort
  extends EmbedConfigPortProps, ValidateDOMAttrsConfigPort<EmbedAttrsShape> {}

export interface EmbedPublicPortProps {
  readonly canSwap: boolean;

  registerQuickActionsElement(callback: RegisterQuickActionsElementCallbackFn): void;
}

export interface EmbedPublicPort
  extends EmbedPublicPortProps, ValidateDOMAttrsPublicPort<EmbedAttrsShape> {}

export interface EmbedAdapter {
  configPort: EmbedConfigPort;
  publicPort: EmbedPublicPort;
}

export interface EmbedSettings {
  captionPlaceholder?: string;
}

export interface CreateEmbedAdapterParams extends CreateAdapterParams<EmbedSettings> {}

export interface CreateEmbedAdapterResult extends EmbedAdapter {}
