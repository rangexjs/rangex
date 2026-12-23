import type { sourceTypes } from "./SourceTypes";

export type SourceType = (typeof sourceTypes)[number];

export type MediaType = Exclude<SourceType, "embed">;
