import type { BindDerivedStateParams, ReadableState } from "#utilities";

import type { CreateAdapterParams } from "../_Utilities";

export type CounterFn = (text: string) => number;

export interface CharacterCountConfigPortProps {
  readonly countCharacters: CounterFn;
  readonly countWords: CounterFn;

  bindCharacters(params: BindDerivedStateParams<number>): () => void;
  bindWords(params: BindDerivedStateParams<number>): () => void;
}

export interface CharacterCountConfigPort extends CharacterCountConfigPortProps {}

export interface CharacterCountPublicPortProps {
  readonly characters: ReadableState<number>;
  readonly words: ReadableState<number>;
}

export interface CharacterCountPublicPort extends CharacterCountPublicPortProps {}

export interface CharacterCountAdapter {
  configPort: CharacterCountConfigPort;
  publicPort: CharacterCountPublicPort;
}

export interface CharacterCountSettings {
  countCharacters?: CounterFn;
  countWords?: CounterFn;
}

export interface CreateCharacterCountAdapterParams extends CreateAdapterParams<CharacterCountSettings> {}

export interface CreateCharacterCountAdapterResult extends CharacterCountAdapter {}
