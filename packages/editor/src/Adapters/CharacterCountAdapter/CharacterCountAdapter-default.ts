import type { CounterFn } from "./CharacterCountAdapter-types";

/*
 * Counts the grapheme clusters of the text, so an emoji or a letter with combining marks counts as one character.
 * Line breaks are not counted.
 */
export const createDefaultCharacterCounter = (): CounterFn => {
  const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });

  const countCharacters: CounterFn = (text) => {
    let characters = 0;

    for (const { segment } of segmenter.segment(text)) {
      if (segment !== "\n") {
        characters += 1;
      }
    }

    return characters;
  };

  return countCharacters;
};

/*
 * Counts the word-like segments of the text, using the runtime's default locale.
 */
export const createDefaultWordCounter = (): CounterFn => {
  const segmenter = new Intl.Segmenter(undefined, { granularity: "word" });

  const countWords: CounterFn = (text) => {
    let words = 0;

    for (const { isWordLike } of segmenter.segment(text)) {
      if (isWordLike) {
        words += 1;
      }
    }

    return words;
  };

  return countWords;
};
