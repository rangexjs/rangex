import type { InlineComponent } from "@rangex/core";

import type {
  GetTemplateVariablePartsResult,
  TemplateVariableParamsMismatches,
} from "#components/TemplateVariable";
import type { TemplateVariableFields } from "#storage";
import type { BindDerivedStateParams, ReadableState, WritableState } from "#utilities";

import type {
  CaretMenuConfigPort,
  CaretMenuPublicPort,
  CreateAdapterParams,
  HandleElementContext,
  MountElementFn,
  QuickActionsRegistryAnchorStyleFn,
  QuickActionsRegistryOptions,
} from "../_Utilities";
import type {
  TemplateVariableConfigHandle,
  TemplateVariablePublicHandle,
} from "./CreateTemplateVariableHandle";

export interface TemplateVariableFieldConfig {
  placeholder: string;
  initialValue?: string;
}

export type TemplateVariableFieldsConfig<FieldName extends string = string> = Record<
  FieldName,
  TemplateVariableFieldConfig
>;

export interface TemplateVariableItem {
  fieldName: string;
}

export type TemplateVariableItems = TemplateVariableItem[];

export interface TemplateVariablePlacementOption {
  fieldName: string;
}

export interface InsertParams extends TemplateVariablePlacementOption {}

export interface SelectParams extends TemplateVariablePlacementOption {}

export interface ValidateParams extends TemplateVariablePlacementOption {}

export interface ValidatePartialParams {
  fieldName?: string;
}

export type ValidateResult = TemplateVariableParamsMismatches | null;

export interface FieldMismatch {
  reason: string;
}

export type ValidateFieldValueResult = FieldMismatch | null;

export type OnInsertCallbackFn = (params: InsertParams) => void;
export type OnSetFieldsCallbackFn = (fields: TemplateVariableFields) => void;
export type OnSelectCallbackFn = (params: SelectParams) => void;
export type ValidateProviderFn = (params: ValidateParams) => ValidateResult;
export type ValidatePartialProviderFn = (params: ValidatePartialParams) => ValidateResult;
export type ValidateFieldValueProviderFn = (value: string) => ValidateFieldValueResult;

export type QuickActionsElementContext = HandleElementContext<TemplateVariablePublicHandle>;

export type QuickActionsAnchorName = keyof GetTemplateVariablePartsResult;

export type QuickActionsAnchorStyleFn = QuickActionsRegistryAnchorStyleFn<QuickActionsAnchorName>;

export type MountQuickActionsElementFn = MountElementFn<QuickActionsElementContext>;

export type QuickActionsElementOptions = QuickActionsRegistryOptions<QuickActionsAnchorName>;

export interface TemplateVariableConfigPortProps {
  readonly caretMenu: CaretMenuConfigPort;
  readonly fieldsConfig: TemplateVariableFieldsConfig;

  bindCanInsert(params: BindDerivedStateParams<boolean>): () => void;
  bindFields(params: BindDerivedStateParams<TemplateVariableFields>): () => void;

  onInsert(callback: OnInsertCallbackFn): () => void;
  onSetFields(callback: OnSetFieldsCallbackFn): () => void;
  onSelect(callback: OnSelectCallbackFn): () => void;

  registerValidate(provider: ValidateProviderFn): void;
  registerValidatePartial(provider: ValidatePartialProviderFn): void;
  registerValidateFieldValue(provider: ValidateFieldValueProviderFn): void;

  createHandle(component: InlineComponent): TemplateVariableConfigHandle;
}

export interface TemplateVariableConfigPort extends TemplateVariableConfigPortProps {}

export interface TemplateVariablePublicPortProps {
  readonly caretMenu: CaretMenuPublicPort;
  readonly canInsert: ReadableState<boolean>;
  readonly fields: WritableState<TemplateVariableFields>;
  readonly fieldsConfig: TemplateVariableFieldsConfig;
  readonly items: TemplateVariableItems;

  insert(params: InsertParams): void;
  select(params: SelectParams): void;

  validate(params: ValidateParams): ValidateResult;
  validatePartial(params: ValidatePartialParams): ValidateResult;
  validateFieldValue(value: string): ValidateFieldValueResult;

  registerQuickActionsElement(
    mount: MountQuickActionsElementFn,
    options?: QuickActionsElementOptions,
  ): void;
}

export interface TemplateVariablePublicPort extends TemplateVariablePublicPortProps {}

export interface TemplateVariableInternals {
  fieldsConfig: TemplateVariableFieldsConfig;
  items: TemplateVariableItems;
}

export interface TemplateVariableAdapter {
  configPort: TemplateVariableConfigPort;
  publicPort: TemplateVariablePublicPort;
}

export interface TemplateVariableSettings<FieldName extends string> {
  fieldsConfig: TemplateVariableFieldsConfig<FieldName>;
}

export interface CreateTemplateVariableAdapterParams extends CreateAdapterParams<
  TemplateVariableSettings<string>
> {}

export interface CreateTemplateVariableAdapterResult extends TemplateVariableAdapter {}
