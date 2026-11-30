import type { ThemeValue } from "#context";
import type { StateEmitter } from "#utilities";

export interface CreateStateEmittersParams {
  theme?: ThemeValue;
}

export interface AppStateEmitters {
  theme: StateEmitter<ThemeValue>;
  isLocked: StateEmitter<boolean>;
}
