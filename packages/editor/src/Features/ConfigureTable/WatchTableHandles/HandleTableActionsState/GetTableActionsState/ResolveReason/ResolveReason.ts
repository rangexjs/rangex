import type { ResolveReasonParams, ResolveReasonResult } from "./ResolveReason-types";

/*
 * Returns the reason of the first failed check, or undefined when every check passes.
 */
export const resolveReason = <Reason extends string>(
  checks: ResolveReasonParams<Reason>,
): ResolveReasonResult<Reason> => {
  const failedCheck = checks.find(([isValid]) => !isValid);

  const reason = failedCheck?.[1];

  return reason;
};
