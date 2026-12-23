import type { CollectMismatchesParams, CollectMismatchesResult } from "./CollectMismatches-types";

/*
 * Puts the failed params' mismatches in one object by the param's name. Returns null when none of them failed.
 */
export const collectMismatches = <TMismatches extends object>(
  params: CollectMismatchesParams<TMismatches>,
): CollectMismatchesResult<TMismatches> => {
  const mismatches: Partial<TMismatches> = {};

  for (const paramName in params) {
    const mismatch = params[paramName];

    if (mismatch !== null) {
      mismatches[paramName] = mismatch;
    }
  }

  const failedParamNames = Object.keys(mismatches);

  if (failedParamNames.length > 0) {
    return mismatches;
  }

  return null;
};
