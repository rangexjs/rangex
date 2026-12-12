import type { ComponentSchema } from "../../_Utilities";
import type { embedDefinition } from "../EmbedDefinition";
import type { CreateEmbedAttrValidatorsParams, EmbedAttrValidators } from "../EmbedDOMAttrs";

export interface EmbedSchema extends ComponentSchema<typeof embedDefinition.blockComponent.name> {
  attrValidators: EmbedAttrValidators;
}

export interface CreateEmbedSchemaParams {
  attrValidators?: CreateEmbedAttrValidatorsParams;
}

export type CreateEmbedSchemaResult = EmbedSchema;
