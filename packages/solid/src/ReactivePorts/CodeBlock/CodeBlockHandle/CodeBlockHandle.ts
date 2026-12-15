import type { CodeBlockPublicHandle } from "@rangex/editor/code-block";
import { createSignal, onCleanup } from "solid-js";

import type { ReactiveCodeBlockHandle } from "./CodeBlockHandle-types";

export const CodeBlockHandle = (publicHandle: CodeBlockPublicHandle): ReactiveCodeBlockHandle => {
  const [language, setLanguage] = createSignal(publicHandle.language);
  const [theme, setTheme] = createSignal(publicHandle.theme);
  const [isQuickActionsOpen, setIsQuickActionsOpen] = createSignal(publicHandle.isQuickActionsOpen);

  onCleanup(publicHandle.onLanguageUpdate(setLanguage));
  onCleanup(publicHandle.onThemeUpdate(setTheme));
  onCleanup(publicHandle.onIsQuickActionsOpenUpdate(setIsQuickActionsOpen));

  const handle: ReactiveCodeBlockHandle = {
    language,
    theme,
    isQuickActionsOpen,
  };

  return handle;
};
