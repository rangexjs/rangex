import type { ComponentSchema } from "../../_Utilities";
import type { videoDefinition } from "../VideoDefinition";
import type { CreateVideoAttrValidatorsParams, VideoAttrValidators } from "../VideoDOMAttrs";

export interface VideoSchema extends ComponentSchema<typeof videoDefinition.blockComponent.name> {
  attrValidators: VideoAttrValidators;
}

export interface CreateVideoSchemaParams {
  attrValidators?: CreateVideoAttrValidatorsParams;
}

export type CreateVideoSchemaResult = VideoSchema;
