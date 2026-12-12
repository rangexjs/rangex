import { validateSourceComponentDraft } from "../../_Utilities";
import { audioDefinition } from "../AudioDefinition";
import { audioAttrsShape } from "../AudioDOMAttrs";
import { audioStoragePattern } from "../AudioStorage";
import type {
  ValidateAudioDraftParams,
  ValidateAudioDraftResult,
} from "./ValidateAudioDraft-types";

/*
 * Validates an Audio as a source component (see validateSourceComponentDraft), with `audio` as its source element.
 */
export const validateAudioDraft = ({
  componentDraft,
  attrValidators,
}: ValidateAudioDraftParams): ValidateAudioDraftResult => {
  const audioFailed = validateSourceComponentDraft({
    componentDraft,
    blockComponentDefinition: audioDefinition.blockComponent,
    customStorage: audioStoragePattern,
    sourceElementLocalName: "audio",
    lineAttrsShape: audioAttrsShape.line,
    lineAttrValidators: attrValidators.line,
    blockAttrsShape: audioAttrsShape.block,
    blockAttrValidators: attrValidators.block,
    sourceElementAttrsShape: audioAttrsShape.audio,
    sourceElementAttrValidators: attrValidators.audio,
  });

  if (audioFailed) {
    return audioFailed;
  }

  return null;
};
