import { collectMismatches } from "../../_Utilities";
import { isUserId } from "../MentionStorage";
import type {
  MentionParamsMismatches,
  ValidateMentionDisplayTextParams,
  ValidateMentionDisplayTextResult,
  ValidateMentionParamsParams,
  ValidateMentionParamsResult,
  ValidateMentionPartialParamsParams,
  ValidateMentionPartialParamsResult,
  ValidateMentionUserIdParams,
  ValidateMentionUserIdResult,
} from "./ValidateMentionParams-types";

/*
 * Validates a user id by the storage's rule (see isUserId). Returns the mismatch, or null when it's valid.
 */
export const validateMentionUserId = ({
  userId,
}: ValidateMentionUserIdParams): ValidateMentionUserIdResult => {
  if (!isUserId(userId)) {
    return { reason: "must be a valid user id" };
  }

  return null;
};

/*
 * A display text is valid if it isn't empty. Returns the mismatch, or null when it's valid.
 */
export const validateMentionDisplayText = ({
  displayText,
}: ValidateMentionDisplayTextParams): ValidateMentionDisplayTextResult => {
  if (displayText === "") {
    return { reason: "must not be empty" };
  }

  return null;
};

/*
 * Validates every param a mention is placed with. Returns every failed param's mismatch by the param's name, or null when
 * a mention can be placed with them.
 */
export const validateMentionParams = ({
  userId,
  displayText,
}: ValidateMentionParamsParams): ValidateMentionParamsResult => {
  const userIdMismatch = validateMentionUserId({ userId });
  const displayTextMismatch = validateMentionDisplayText({ displayText });

  const mismatches = collectMismatches<MentionParamsMismatches>({
    userId: userIdMismatch,
    displayText: displayTextMismatch,
  });

  return mismatches;
};

/*
 * Validates only the given params: one left out isn't checked. Returns every failed param's mismatch by the param's name,
 * or null when the given ones are valid.
 */
export const validateMentionPartialParams = ({
  userId,
  displayText,
}: ValidateMentionPartialParamsParams): ValidateMentionPartialParamsResult => {
  const userIdMismatch = userId === undefined ? null : validateMentionUserId({ userId });

  const displayTextMismatch =
    displayText === undefined ? null : validateMentionDisplayText({ displayText });

  const mismatches = collectMismatches<MentionParamsMismatches>({
    userId: userIdMismatch,
    displayText: displayTextMismatch,
  });

  return mismatches;
};
