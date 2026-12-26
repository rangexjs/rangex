import {
  SourcePlaceholder as SourcePlaceholderFactory,
  type SourcePlaceholderSettings,
} from "@rangex/editor/source-placeholder";

import { registerSourcePlaceholder } from "#features";

import type { Extension } from "../_Utilities";
import type { SourcePlaceholderUISettings } from "./SourcePlaceholder-types";

export const SourcePlaceholder = (
  settings: SourcePlaceholderSettings,
  uiSettings: SourcePlaceholderUISettings,
): Extension => {
  return {
    createAdapter: () => SourcePlaceholderFactory(settings),
    components: {
      floatingComponents: [],
      statusBarComponents: [],
    },
    register: (editor) => {
      registerSourcePlaceholder({ editor, settings: uiSettings });
    },
  };
};
