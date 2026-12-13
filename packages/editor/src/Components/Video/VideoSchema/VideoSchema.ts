import { validateVideoDraft } from "../ValidateVideoDraft";
import { videoDefinition } from "../VideoDefinition";
import { createVideoAttrValidators } from "../VideoDOMAttrs";
import type {
  CreateVideoSchemaParams,
  CreateVideoSchemaResult,
  VideoSchema,
} from "./VideoSchema-types";

/*
 * Creates the Video's ComponentSchema: its attribute validators, the defaults replaced by the given ones (see
 * createVideoAttrValidators), and the snapshot validator that checks the Videos by them.
 */
export const createVideoSchema = ({
  attrValidators = {},
}: CreateVideoSchemaParams = {}): CreateVideoSchemaResult => {
  const videoAttrValidators = createVideoAttrValidators(attrValidators);

  const videoSchema: VideoSchema = {
    name: videoDefinition.blockComponent.name,
    attrValidators: videoAttrValidators,
    validate: ({ componentDraft }) =>
      validateVideoDraft({ componentDraft, attrValidators: videoAttrValidators }),
  };

  return videoSchema;
};
