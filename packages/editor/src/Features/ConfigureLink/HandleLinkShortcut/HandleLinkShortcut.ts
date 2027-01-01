import { componentsName } from "#constants";
import { platform } from "#utilities";

import type { HandleLinkShortcutParams } from "./HandleLinkShortcut-types";

/*
 * Matches Ctrl+K, or Cmd+K on Apple devices.
 */
const isLinkShortcut = ({ key, ctrlKey, metaKey, shiftKey, altKey }: KeyboardEvent) => {
  if (key.toLowerCase() !== "k" || shiftKey || altKey) {
    return false;
  }

  const isApple = platform.os === "macos" || platform.os === "ios";

  return isApple ? metaKey && !ctrlKey : ctrlKey && !metaKey;
};

/*
 * Opens the inline menu of the link that holds the selection with the shortcut. Outside a link the shortcut is left to
 * the consumer. Returns a cleanup function.
 */
export const handleLinkShortcut = ({
  editorAPI,
  componentLookup,
  inlineMenuTriggers,
}: HandleLinkShortcutParams) => {
  const unregisterKeydown = editorAPI.registerEventInterceptor({
    type: "keydown",
    interceptor: (event) => {
      if (!isLinkShortcut(event)) {
        return false;
      }

      const link = componentLookup.closestBySelection({ components: [componentsName.link] });

      if (!link) {
        return false;
      }

      const isOpened = inlineMenuTriggers.openByShortcut(link);

      if (isOpened) {
        event.stopPropagation();
      }

      return isOpened;
    },
  });

  return () => {
    unregisterKeydown();
  };
};
