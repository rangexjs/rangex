import type { ComponentSchema } from "../../_Utilities";
import type { imageDefinition } from "../ImageDefinition";
import type { CreateImageAttrValidatorsParams, ImageAttrValidators } from "../ImageDOMAttrs";

export interface ImageSchema extends ComponentSchema<typeof imageDefinition.blockComponent.name> {
  attrValidators: ImageAttrValidators;
}

export interface CreateImageSchemaParams {
  attrValidators?: CreateImageAttrValidatorsParams;
}

export type CreateImageSchemaResult = ImageSchema;
