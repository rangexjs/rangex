import { type Accessor, createContext } from "solid-js";

export type ThemeValue = "light" | "dark" | "system";

export interface AppState {
  theme: Accessor<ThemeValue>;
  setTheme(theme: ThemeValue): void;
  isLocked: Accessor<boolean>;
}

export const AppStateContext = createContext<AppState>();
