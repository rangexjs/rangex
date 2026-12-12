import type { RootEditable } from "@rangex/core";

import type { TemplateVariableFieldsConfig } from "#adapters/TemplateVariable";
import type { TemplateVariableFields } from "#storage";

export interface UpdateAllTemplateVariableNodesParams {
  rootEditable: RootEditable;
  storage: TemplateVariableFields;
  fieldsConfig: TemplateVariableFieldsConfig;
}
