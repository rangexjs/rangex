import { codeBlockDefinition } from "../CodeBlockDefinition";
import { createCodeBlockAttrValidators } from "../CodeBlockDOMAttrs";
import { validateCodeBlockDraft } from "../ValidateCodeBlockDraft";
import type {
  CodeBlockSchema,
  CreateCodeBlockSchemaParams,
  CreateCodeBlockSchemaResult,
} from "./CodeBlockSchema-types";

/*
 * Creates the CodeBlock's ComponentSchema: its attribute validators, the defaults replaced by the given ones (see
 * createCodeBlockAttrValidators), and the snapshot validator that checks the CodeBlocks by them and resolves their
 * storage by the given validateStorage.
 */
export const createCodeBlockSchema = ({
  attrValidators = {},
  validateStorage,
}: CreateCodeBlockSchemaParams = {}): CreateCodeBlockSchemaResult => {
  const codeBlockAttrValidators = createCodeBlockAttrValidators(attrValidators);

  const codeBlockSchema: CodeBlockSchema = {
    name: codeBlockDefinition.blockComponent.name,
    attrValidators: codeBlockAttrValidators,
    validate: ({ componentDraft }) =>
      validateCodeBlockDraft({
        componentDraft,
        attrValidators: codeBlockAttrValidators,
        validateStorage,
      }),
  };

  return codeBlockSchema;
};
