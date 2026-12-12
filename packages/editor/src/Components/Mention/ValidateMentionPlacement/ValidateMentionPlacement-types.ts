export interface MentionDisplayTextMismatch {
  reason: string;
}

export interface ValidateMentionDisplayTextParams {
  displayText: string;
}

export type ValidateMentionDisplayTextResult = MentionDisplayTextMismatch | null;

export interface ValidateMentionPlacementParams {
  userId: string;
  displayText: string;
}

export interface MentionPlacementMismatch {
  field: "userId" | "displayText";
  reason: string;
}

export type ValidateMentionPlacementResult = MentionPlacementMismatch | null;
