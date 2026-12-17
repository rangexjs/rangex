import { render } from "@solidjs/web";

import { AudioQuickActions } from "../AudioQuickActions";
import type { RegisterAudioQuickActionsParams } from "./RegisterAudioQuickActions-types";

/*
 * Renders an AudioQuickActions into every audio's quick actions element the editor creates.
 */
export const registerAudioQuickActions = ({ editor }: RegisterAudioQuickActionsParams) => {
  if (!editor.audio) {
    throw new Error("Audio can't be undefined.");
  }

  editor.audio.registerQuickActionsElement((element, { handle }) => {
    const dispose = render(() => <AudioQuickActions editor={editor} handle={handle} />, element);

    return () => {
      dispose();
    };
  });
};
