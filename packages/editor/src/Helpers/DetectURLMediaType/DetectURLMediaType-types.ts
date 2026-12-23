import type { MediaType } from "#adapters";

export type MediaTypeExtensions = Partial<Record<MediaType, string[]>>;

export type DetectURLMediaTypeResult = MediaType | null;
