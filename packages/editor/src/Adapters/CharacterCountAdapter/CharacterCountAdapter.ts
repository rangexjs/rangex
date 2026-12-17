import { createDerivedState, createReadableState, extendObjectProperties } from "#utilities";

import {
  createDefaultCharacterCounter,
  createDefaultWordCounter,
} from "./CharacterCountAdapter-default";
import type {
  CharacterCountConfigPort,
  CharacterCountConfigPortProps,
  CharacterCountPublicPort,
  CharacterCountPublicPortProps,
  CreateCharacterCountAdapterParams,
  CreateCharacterCountAdapterResult,
} from "./CharacterCountAdapter-types";

export const createCharacterCountAdapter = (
  ...params: CreateCharacterCountAdapterParams
): CreateCharacterCountAdapterResult => {
  const [
    { countCharacters = createDefaultCharacterCounter(), countWords = createDefaultWordCounter() },
    { scheduler },
  ] = params;

  // States
  const charactersState = createDerivedState({ initialState: 0, scheduler });
  const wordsState = createDerivedState({ initialState: 0, scheduler });

  const characters = createReadableState({ state: charactersState });
  const words = createReadableState({ state: wordsState });

  const configPort: CharacterCountConfigPort = extendObjectProperties({}, {
    get countCharacters() {
      return countCharacters;
    },

    get countWords() {
      return countWords;
    },

    bindCharacters(params) {
      const unbind = charactersState.bind(params);

      return unbind;
    },

    bindWords(params) {
      const unbind = wordsState.bind(params);

      return unbind;
    },
  } satisfies CharacterCountConfigPortProps);

  const publicPort: CharacterCountPublicPort = extendObjectProperties({}, {
    get characters() {
      return characters;
    },

    get words() {
      return words;
    },
  } satisfies CharacterCountPublicPortProps);

  return { configPort, publicPort };
};
