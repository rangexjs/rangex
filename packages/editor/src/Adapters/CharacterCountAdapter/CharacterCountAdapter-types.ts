import type { CreateAdapterParams } from "../_Utilities";

export type CounterFn = (text: string) => number;

export interface CharacterCountState {
  characters?: number;
  words?: number;
}

export type OnCharactersUpdateCallbackFn = (characters: number) => void;
export type OnWordsUpdateCallbackFn = (words: number) => void;

export interface UpdateStateParams extends CharacterCountState {}

export interface CharacterCountConfigPortProps {
  readonly countCharacters: CounterFn;
  readonly countWords: CounterFn;

  updateState(params: UpdateStateParams): void;
}

export interface CharacterCountConfigPort extends CharacterCountConfigPortProps {}

export interface CharacterCountPublicPortProps {
  readonly characters: number;
  readonly words: number;

  onCharactersUpdate(callback: OnCharactersUpdateCallbackFn): () => void;
  onWordsUpdate(callback: OnWordsUpdateCallbackFn): () => void;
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
