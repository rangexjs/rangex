import { validateSourceComponentDraft } from "../../_Utilities";
import { embedDefinition } from "../EmbedDefinition";
import { embedAttrsShape } from "../EmbedDOMAttrs";
import { embedStoragePattern } from "../EmbedStorage";
import type {
  ValidateEmbedDraftParams,
  ValidateEmbedDraftResult,
} from "./ValidateEmbedDraft-types";

/*
 * Validates an Embed as a source component (see validateSourceComponentDraft), with `iframe` as its source element.
 */
export const validateEmbedDraft = ({
  componentDraft,
  attrValidators,
}: ValidateEmbedDraftParams): ValidateEmbedDraftResult => {
  const embedFailed = validateSourceComponentDraft({
    componentDraft,
    blockComponentDefinition: embedDefinition.blockComponent,
    customStorage: embedStoragePattern,
    sourceElementLocalName: "iframe",
    lineAttrsShape: embedAttrsShape.line,
    lineAttrValidators: attrValidators.line,
    blockAttrsShape: embedAttrsShape.block,
    blockAttrValidators: attrValidators.block,
    sourceElementAttrsShape: embedAttrsShape.iframe,
    sourceElementAttrValidators: attrValidators.iframe,
  });

  if (embedFailed) {
    return embedFailed;
  }

  return null;
};
