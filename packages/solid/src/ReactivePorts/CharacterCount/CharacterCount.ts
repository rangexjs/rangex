import type { CharacterCountPublicPort } from "@rangex/editor/character-count";

import { createStateAccessor, type PreserveUndefined } from "../../_Utilities";
import type { ReactiveCharacterCountPort } from "./CharacterCount-types";

export const CharacterCount = <T extends CharacterCountPublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveCharacterCountPort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveCharacterCountPort>;
  }

  const port: ReactiveCharacterCountPort = {
    characters: createStateAccessor(publicPort.characters),
    words: createStateAccessor(publicPort.words),
  };

  return port as PreserveUndefined<T, ReactiveCharacterCountPort>;
};
