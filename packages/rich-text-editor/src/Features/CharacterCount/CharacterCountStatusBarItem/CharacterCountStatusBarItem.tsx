import { CharacterCount } from "@rangex/solid";

import { useEditorContext } from "#context";

const formatCount = (count: number, singular: string, plural: string) => {
  const unit = count === 1 ? singular : plural;

  return `${count} ${unit}`;
};

export const CharacterCountStatusBarItem = () => {
  const editor = useEditorContext();
  const { characterCount } = editor;

  if (!characterCount) {
    throw new Error("CharacterCount can't be undefined.");
  }

  const $characterCount = CharacterCount(characterCount);

  return (
    <span class="tabular-nums">
      {formatCount($characterCount.words(), "word", "words")} ·{" "}
      {formatCount($characterCount.characters(), "character", "characters")}
    </span>
  );
};
