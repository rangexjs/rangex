import type { JSX } from "@solidjs/web";

import type { ExtensionStatusBarComponents } from "#extensions";

export interface StatusBarProps {
  class?: JSX.ClassValue;
  components: ExtensionStatusBarComponents;
}
