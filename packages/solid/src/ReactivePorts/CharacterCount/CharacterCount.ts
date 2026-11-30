import type { CharacterCountPublicPort } from "@rangex/editor/character-count";
import { createSignal, onCleanup } from "solid-js";

import type { PreserveUndefined } from "../../_Utilities";
import type { ReactiveCharacterCountPort } from "./CharacterCount-types";

export const CharacterCount = <T extends CharacterCountPublicPort | undefined>(
  publicPort: T,
): PreserveUndefined<T, ReactiveCharacterCountPort> => {
  if (!publicPort) {
    return undefined as PreserveUndefined<T, ReactiveCharacterCountPort>;
  }

  const [characters, setCharacters] = createSignal(publicPort.characters);
  const [words, setWords] = createSignal(publicPort.words);

  onCleanup(publicPort.onCharactersUpdate(setCharacters));
  onCleanup(publicPort.onWordsUpdate(setWords));

  const port: ReactiveCharacterCountPort = {
    characters,
    words,
  };

  return port as PreserveUndefined<T, ReactiveCharacterCountPort>;
};
