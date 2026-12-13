import type { ComponentSchema } from "../../_Utilities";
import type { linkDefinition } from "../LinkDefinition";
import type { CreateLinkAttrValidatorsParams, LinkAttrValidators } from "../LinkDOMAttrs";

export interface LinkSchema extends ComponentSchema<typeof linkDefinition.inlineComponent.name> {
  attrValidators: LinkAttrValidators;
}

export interface CreateLinkSchemaParams {
  attrValidators?: CreateLinkAttrValidatorsParams;
}

export type CreateLinkSchemaResult = LinkSchema;
