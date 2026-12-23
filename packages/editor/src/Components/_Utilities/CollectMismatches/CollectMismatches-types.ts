/*
 * Every param's mismatch, or null when the param is valid or wasn't checked. No param can be left out.
 */
export type CollectMismatchesParams<TMismatches extends object> = {
  [ParamName in keyof TMismatches]-?: NonNullable<TMismatches[ParamName]> | null;
};

export type CollectMismatchesResult<TMismatches extends object> = Partial<TMismatches> | null;
