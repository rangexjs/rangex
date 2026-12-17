import type { InlineComponent } from "@rangex/core";

import type {
  CaretMenuConfigPort,
  CaretMenuPublicPort,
  CreateAdapterParams,
  HandleElementContext,
  RegisterElementCallbackFn,
} from "../_Utilities";
import type { MentionConfigHandle, MentionPublicHandle } from "./CreateMentionHandle";

export interface SelectParams {
  userId: string;
  displayText: string;
}

export interface DisplayTextMismatch {
  reason: string;
}

export type ValidateDisplayTextResult = DisplayTextMismatch | null;

export type OnSelectCallbackFn = (params: SelectParams) => void;
export type ValidateDisplayTextProviderFn = (displayText: string) => ValidateDisplayTextResult;

export type QuickActionsElementContext = HandleElementContext<MentionPublicHandle>;

export type RegisterQuickActionsElementCallbackFn =
  RegisterElementCallbackFn<QuickActionsElementContext>;

export interface MentionConfigPortProps {
  readonly caretMenu: CaretMenuConfigPort;

  onSelect(callback: OnSelectCallbackFn): () => void;

  registerValidateDisplayText(provider: ValidateDisplayTextProviderFn): void;

  createHandle(component: InlineComponent): MentionConfigHandle;
}

export interface MentionConfigPort extends MentionConfigPortProps {}

export interface MentionPublicPortProps {
  readonly caretMenu: CaretMenuPublicPort;

  select(params: SelectParams): void;

  validateDisplayText(displayText: string): ValidateDisplayTextResult;

  registerQuickActionsElement(callback: RegisterQuickActionsElementCallbackFn): void;
}

export interface MentionPublicPort extends MentionPublicPortProps {}

export interface MentionAdapter {
  configPort: MentionConfigPort;
  publicPort: MentionPublicPort;
}

export interface MentionSettings {}

export interface CreateMentionAdapterParams extends CreateAdapterParams<MentionSettings> {}

export interface CreateMentionAdapterResult extends MentionAdapter {}
