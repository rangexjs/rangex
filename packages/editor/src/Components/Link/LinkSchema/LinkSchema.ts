import { linkDefinition } from "../LinkDefinition";
import { createLinkAttrValidators } from "../LinkDOMAttrs";
import { validateLinkDraft } from "../ValidateLinkDraft";
import type {
  CreateLinkSchemaParams,
  CreateLinkSchemaResult,
  LinkSchema,
} from "./LinkSchema-types";

/*
 * Creates the Link's ComponentSchema: its attribute validators, the defaults replaced by the given ones (see
 * createLinkAttrValidators), and the snapshot validator that checks the Links by them.
 */
export const createLinkSchema = ({
  attrValidators = {},
}: CreateLinkSchemaParams = {}): CreateLinkSchemaResult => {
  const linkAttrValidators = createLinkAttrValidators(attrValidators);

  const linkSchema: LinkSchema = {
    name: linkDefinition.inlineComponent.name,
    attrValidators: linkAttrValidators,
    validate: ({ componentDraft }) =>
      validateLinkDraft({ componentDraft, attrValidators: linkAttrValidators }),
  };

  return linkSchema;
};
