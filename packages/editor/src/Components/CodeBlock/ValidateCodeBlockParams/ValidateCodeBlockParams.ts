import { isCodeBlockLanguage, isCodeBlockTheme, maxCodeBlockNameLength } from "../CodeBlockStorage";
import type {
  CodeBlockParamsMismatches,
  CollectMismatchesParams,
  CollectMismatchesResult,
  ValidateCodeBlockLanguageParams,
  ValidateCodeBlockLanguageResult,
  ValidateCodeBlockParamsParams,
  ValidateCodeBlockParamsResult,
  ValidateCodeBlockPartialParamsParams,
  ValidateCodeBlockPartialParamsResult,
  ValidateCodeBlockThemeParams,
  ValidateCodeBlockThemeResult,
} from "./ValidateCodeBlockParams-types";

/*
 * Puts the failed params' mismatches in one object by the param's name. Returns null when none of them failed.
 */
const collectMismatches = ({
  languageMismatch,
  themeMismatch,
}: CollectMismatchesParams): CollectMismatchesResult => {
  const mismatches: CodeBlockParamsMismatches = {};

  if (languageMismatch) {
    mismatches.language = languageMismatch;
  }

  if (themeMismatch) {
    mismatches.theme = themeMismatch;
  }

  const failedParamNames = Object.keys(mismatches);

  if (failedParamNames.length > 0) {
    return mismatches;
  }

  return null;
};

/*
 * Validates a language by the storage's rule (see isCodeBlockLanguage). Returns the mismatch, or null when it's valid.
 */
export const validateCodeBlockLanguage = ({
  language,
}: ValidateCodeBlockLanguageParams): ValidateCodeBlockLanguageResult => {
  if (!isCodeBlockLanguage(language)) {
    return {
      reason: `must not be empty, and at most ${maxCodeBlockNameLength} characters long`,
    };
  }

  return null;
};

/*
 * Validates a theme by the storage's rule (see isCodeBlockTheme). Returns the mismatch, or null when it's valid.
 */
export const validateCodeBlockTheme = ({
  theme,
}: ValidateCodeBlockThemeParams): ValidateCodeBlockThemeResult => {
  if (!isCodeBlockTheme(theme)) {
    return {
      reason: `its names must not be empty, and at most ${maxCodeBlockNameLength} characters long`,
    };
  }

  return null;
};

/*
 * Validates every param a CodeBlock is placed with (inserted, wrapped or turned into). Its attributes aren't given: the
 * highlighter sets them. Returns every failed param's mismatch by the param's name, or null when a CodeBlock can be
 * placed with them.
 */
export const validateCodeBlockParams = ({
  language,
  theme,
}: ValidateCodeBlockParamsParams): ValidateCodeBlockParamsResult => {
  const languageMismatch = validateCodeBlockLanguage({ language });
  const themeMismatch = validateCodeBlockTheme({ theme });

  const mismatches = collectMismatches({ languageMismatch, themeMismatch });

  return mismatches;
};

/*
 * Validates only the given params: one left out isn't checked, null is. Returns every failed param's mismatch by the
 * param's name, or null when the given ones are valid.
 */
export const validateCodeBlockPartialParams = ({
  language,
  theme,
}: ValidateCodeBlockPartialParamsParams): ValidateCodeBlockPartialParamsResult => {
  const languageMismatch = language === undefined ? null : validateCodeBlockLanguage({ language });
  const themeMismatch = theme === undefined ? null : validateCodeBlockTheme({ theme });

  const mismatches = collectMismatches({ languageMismatch, themeMismatch });

  return mismatches;
};
