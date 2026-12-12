import type {
  ValidateComponentParams,
  ValidateComponentResult,
  ValidateStorageFn,
} from "#draft-validation";

import type { MentionStorage } from "../MentionStorage";

export interface ValidateMentionDraftParams extends ValidateComponentParams {
  validateStorage: ValidateStorageFn<MentionStorage> | undefined;
}

export type ValidateMentionDraftResult = ValidateComponentResult;
