import { SourcePlaceholder as SourcePlaceholderFactory } from "@rangex/editor/source-placeholder";

import { toolbarButtonsName } from "#constants";
import { registerSourcePlaceholder, SourcePlaceholderToolbarButton } from "#features";

import type { Extension } from "../_Utilities";
import type {
  SourcePlaceholderExtensionSettings,
  SourcePlaceholderUISettings,
} from "./SourcePlaceholder-types";

export const SourcePlaceholder = (
  settings: SourcePlaceholderExtensionSettings,
  uiSettings: SourcePlaceholderUISettings,
): Extension => {
  return {
    createAdapter: () => SourcePlaceholderFactory(settings),
    components: {
      toolbarButtons: {
        [toolbarButtonsName.sourcePlaceholder]: SourcePlaceholderToolbarButton,
      },
      floatingComponents: [],
      statusBarComponents: [],
    },
    register: (editor) => {
      registerSourcePlaceholder({ editor, settings: uiSettings });
    },
  };
};
