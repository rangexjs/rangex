import type { ValidateStorageFn } from "#draft-validation";

import type { ComponentSchema } from "../../_Utilities";
import type { codeBlockDefinition } from "../CodeBlockDefinition";
import type {
  CodeBlockAttrValidators,
  CreateCodeBlockAttrValidatorsParams,
} from "../CodeBlockDOMAttrs";
import type { CodeBlockStorage } from "../CodeBlockStorage";

export interface CodeBlockSchema extends ComponentSchema<
  typeof codeBlockDefinition.blockComponent.name
> {
  attrValidators: CodeBlockAttrValidators;
}

export interface CreateCodeBlockSchemaParams {
  attrValidators?: CreateCodeBlockAttrValidatorsParams;
  validateStorage?: ValidateStorageFn<CodeBlockStorage>;
}

export type CreateCodeBlockSchemaResult = CodeBlockSchema;
