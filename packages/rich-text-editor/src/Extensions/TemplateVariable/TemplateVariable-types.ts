import type { TemplateVariableSettings } from "@rangex/editor/template-variable";

import type { TemplateVariableUIOptions } from "#context";

export interface TemplateVariableExtensionSettings<
  FieldName extends string,
> extends TemplateVariableSettings<FieldName> {}

export interface TemplateVariableUISettings<
  FieldName extends string,
> extends TemplateVariableUIOptions<FieldName> {}
