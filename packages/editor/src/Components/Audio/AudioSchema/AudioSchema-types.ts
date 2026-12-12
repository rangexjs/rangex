import type { ComponentSchema } from "../../_Utilities";
import type { audioDefinition } from "../AudioDefinition";
import type { AudioAttrValidators, CreateAudioAttrValidatorsParams } from "../AudioDOMAttrs";

export interface AudioSchema extends ComponentSchema<typeof audioDefinition.blockComponent.name> {
  attrValidators: AudioAttrValidators;
}

export interface CreateAudioSchemaParams {
  attrValidators?: CreateAudioAttrValidatorsParams;
}

export type CreateAudioSchemaResult = AudioSchema;
