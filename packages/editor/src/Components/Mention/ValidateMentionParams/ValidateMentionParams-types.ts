export interface MentionParamMismatch {
  reason: string;
}

export interface MentionParamsMismatches {
  userId?: MentionParamMismatch;
  displayText?: MentionParamMismatch;
}

export interface ValidateMentionUserIdParams {
  userId: string;
}

export type ValidateMentionUserIdResult = MentionParamMismatch | null;

export interface ValidateMentionDisplayTextParams {
  displayText: string;
}

export type ValidateMentionDisplayTextResult = MentionParamMismatch | null;

export interface ValidateMentionParamsParams {
  userId: string;
  displayText: string;
}

export type ValidateMentionParamsResult = MentionParamsMismatches | null;

export interface ValidateMentionPartialParamsParams {
  userId?: string;
  displayText?: string;
}

export type ValidateMentionPartialParamsResult = MentionParamsMismatches | null;
