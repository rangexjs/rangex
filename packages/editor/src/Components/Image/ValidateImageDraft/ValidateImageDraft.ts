import { validateSourceComponentDraft } from "../../_Utilities";
import { imageDefinition } from "../ImageDefinition";
import { imageAttrsShape } from "../ImageDOMAttrs";
import { imageStoragePattern } from "../ImageStorage";
import type {
  ValidateImageDraftParams,
  ValidateImageDraftResult,
} from "./ValidateImageDraft-types";

/*
 * Validates an Image as a source component (see validateSourceComponentDraft), with `img` as its source element.
 */
export const validateImageDraft = ({
  componentDraft,
  attrValidators,
}: ValidateImageDraftParams): ValidateImageDraftResult => {
  const imageFailed = validateSourceComponentDraft({
    componentDraft,
    blockComponentDefinition: imageDefinition.blockComponent,
    customStorage: imageStoragePattern,
    sourceElementLocalName: "img",
    lineAttrsShape: imageAttrsShape.line,
    lineAttrValidators: attrValidators.line,
    blockAttrsShape: imageAttrsShape.block,
    blockAttrValidators: attrValidators.block,
    sourceElementAttrsShape: imageAttrsShape.img,
    sourceElementAttrValidators: attrValidators.img,
  });

  if (imageFailed) {
    return imageFailed;
  }

  return null;
};
