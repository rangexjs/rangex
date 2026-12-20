export type ResolveReasonParams<Reason extends string> = [boolean, Reason][];

export type ResolveReasonResult<Reason extends string> = Reason | undefined;
