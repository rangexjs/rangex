import { componentsName } from "#constants";

// The components a SourcePlaceholder resolves to
export const sourceTypes = [
  componentsName.audio,
  componentsName.embed,
  componentsName.image,
  componentsName.video,
] as const;
