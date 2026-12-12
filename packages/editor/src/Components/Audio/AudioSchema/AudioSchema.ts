import { audioDefinition } from "../AudioDefinition";
import { createAudioAttrValidators } from "../AudioDOMAttrs";
import { validateAudioDraft } from "../ValidateAudioDraft";
import type {
  AudioSchema,
  CreateAudioSchemaParams,
  CreateAudioSchemaResult,
} from "./AudioSchema-types";

/*
 * Creates the Audio's ComponentSchema: its attribute validators, the defaults replaced by the given ones (see
 * createAudioAttrValidators), and the snapshot validator that checks the Audios by them.
 */
export const createAudioSchema = ({
  attrValidators = {},
}: CreateAudioSchemaParams = {}): CreateAudioSchemaResult => {
  const audioAttrValidators = createAudioAttrValidators(attrValidators);

  const audioSchema: AudioSchema = {
    name: audioDefinition.blockComponent.name,
    attrValidators: audioAttrValidators,
    validate: ({ componentDraft }) =>
      validateAudioDraft({ componentDraft, attrValidators: audioAttrValidators }),
  };

  return audioSchema;
};
