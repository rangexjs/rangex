import { validateSourceComponentDraft } from "../../_Utilities";
import { videoDefinition } from "../VideoDefinition";
import { videoAttrsShape } from "../VideoDOMAttrs";
import { videoStoragePattern } from "../VideoStorage";
import type {
  ValidateVideoDraftParams,
  ValidateVideoDraftResult,
} from "./ValidateVideoDraft-types";

/*
 * Validates a Video as a source component (see validateSourceComponentDraft), with `video` as its source element.
 */
export const validateVideoDraft = ({
  componentDraft,
  attrValidators,
}: ValidateVideoDraftParams): ValidateVideoDraftResult => {
  const videoFailed = validateSourceComponentDraft({
    componentDraft,
    blockComponentDefinition: videoDefinition.blockComponent,
    customStorage: videoStoragePattern,
    sourceElementLocalName: "video",
    lineAttrsShape: videoAttrsShape.line,
    lineAttrValidators: attrValidators.line,
    blockAttrsShape: videoAttrsShape.block,
    blockAttrValidators: attrValidators.block,
    sourceElementAttrsShape: videoAttrsShape.video,
    sourceElementAttrValidators: attrValidators.video,
  });

  if (videoFailed) {
    return videoFailed;
  }

  return null;
};
