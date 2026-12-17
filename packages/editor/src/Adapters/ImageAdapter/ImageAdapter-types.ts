import type { BlockComponent } from "@rangex/core";

import type { ImageAttrsShape } from "#components/Image";

import type {
  BlockResize,
  CreateAdapterParams,
  HandleElementContext,
  RegisterElementCallbackFn,
  ValidateDOMAttrsConfigPort,
  ValidateDOMAttrsPublicPort,
} from "../_Utilities";
import type { ImageConfigHandle, ImagePublicHandle } from "./CreateImageHandle";

export type QuickActionsElementContext = HandleElementContext<ImagePublicHandle>;

export type RegisterQuickActionsElementCallbackFn =
  RegisterElementCallbackFn<QuickActionsElementContext>;

export interface ImageConfigPortProps {
  readonly blockResize: BlockResize;
  readonly captionPlaceholder: string;

  createHandle(component: BlockComponent): ImageConfigHandle;
}

export interface ImageConfigPort
  extends ImageConfigPortProps, ValidateDOMAttrsConfigPort<ImageAttrsShape> {}

export interface ImagePublicPortProps {
  readonly canSwap: boolean;

  registerQuickActionsElement(callback: RegisterQuickActionsElementCallbackFn): void;
}

export interface ImagePublicPort
  extends ImagePublicPortProps, ValidateDOMAttrsPublicPort<ImageAttrsShape> {}

export interface ImageAdapter {
  configPort: ImageConfigPort;
  publicPort: ImagePublicPort;
}

export interface ImageSettings {
  captionPlaceholder?: string;
}

export interface CreateImageAdapterParams extends CreateAdapterParams<ImageSettings> {}

export interface CreateImageAdapterResult extends ImageAdapter {}
