import { imageDefinition } from "../ImageDefinition";
import { createImageAttrValidators } from "../ImageDOMAttrs";
import { validateImageDraft } from "../ValidateImageDraft";
import type {
  CreateImageSchemaParams,
  CreateImageSchemaResult,
  ImageSchema,
} from "./ImageSchema-types";

/*
 * Creates the Image's ComponentSchema: its attribute validators, the defaults replaced by the given ones (see
 * createImageAttrValidators), and the snapshot validator that checks the Images by them.
 */
export const createImageSchema = ({
  attrValidators = {},
}: CreateImageSchemaParams = {}): CreateImageSchemaResult => {
  const imageAttrValidators = createImageAttrValidators(attrValidators);

  const imageSchema: ImageSchema = {
    name: imageDefinition.blockComponent.name,
    attrValidators: imageAttrValidators,
    validate: ({ componentDraft }) =>
      validateImageDraft({ componentDraft, attrValidators: imageAttrValidators }),
  };

  return imageSchema;
};
