import { createStateEmitter, extendObjectProperties } from "#utilities";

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
  UpdateStateParams,
} from "./CharacterCountAdapter-types";

export const createCharacterCountAdapter = (
  ...params: CreateCharacterCountAdapterParams
): CreateCharacterCountAdapterResult => {
  const [
    { countCharacters = createDefaultCharacterCounter(), countWords = createDefaultWordCounter() },
    { adapterBus },
  ] = params;

  adapterBus.registerAdapter("characterCount");

  // States
  const charactersState = createStateEmitter<number>(0);
  const wordsState = createStateEmitter<number>(0);

  const updateState = ({ characters, words }: UpdateStateParams) => {
    if (characters !== undefined) {
      charactersState.set(characters);
    }

    if (words !== undefined) {
      wordsState.set(words);
    }
  };

  const configPort: CharacterCountConfigPort = extendObjectProperties({}, {
    get countCharacters() {
      return countCharacters;
    },

    get countWords() {
      return countWords;
    },

    updateState(params) {
      updateState(params);
    },
  } satisfies CharacterCountConfigPortProps);

  const publicPort: CharacterCountPublicPort = extendObjectProperties({}, {
    get characters() {
      return charactersState.get();
    },

    get words() {
      return wordsState.get();
    },

    onCharactersUpdate(callback) {
      return charactersState.subscribe(callback);
    },

    onWordsUpdate(callback) {
      return wordsState.subscribe(callback);
    },
  } satisfies CharacterCountPublicPortProps);

  return { configPort, publicPort };
};
