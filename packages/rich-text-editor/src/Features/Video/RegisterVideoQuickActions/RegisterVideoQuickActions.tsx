import { render } from "@solidjs/web";

import { VideoQuickActions } from "../VideoQuickActions";
import type { RegisterVideoQuickActionsParams } from "./RegisterVideoQuickActions-types";

/*
 * Renders an VideoQuickActions into every video's quick actions element the editor creates.
 */
export const registerVideoQuickActions = ({ editor }: RegisterVideoQuickActionsParams) => {
  if (!editor.video) {
    throw new Error("Video can't be undefined.");
  }

  editor.video.registerQuickActionsElement((element, { handle }) => {
    const dispose = render(() => <VideoQuickActions editor={editor} handle={handle} />, element);

    return () => {
      dispose();
    };
  });
};
