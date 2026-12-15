import type { CodeBlockPublicHandle } from "@rangex/editor/code-block";
import type { ReactiveCodeBlockHandle, ReactiveReadOnlyPort } from "@rangex/solid";
import type { JSX } from "@solidjs/web";
import { createMemo, createUniqueId, onCleanup } from "solid-js";

import type { CodeBlockUIOptions } from "#context";
import { Icon } from "#ui";
import { hidePopoverIfOpen } from "#utilities";

import { OptionDropdown } from "../../../_Utilities";

interface LanguageDropdownProps {
  handle: CodeBlockPublicHandle;
  $handle: ReactiveCodeBlockHandle;
  options: CodeBlockUIOptions;
  class?: JSX.ClassValue;
}

const LanguageDropdown = (props: LanguageDropdownProps) => {
  const languages = createMemo(() => props.options.languages ?? []);

  const languageValue = createMemo(() => props.$handle.language());

  const onSelect = (selected: string | null) => {
    props.handle.changeLanguage(selected);
  };

  return (
    <OptionDropdown<string | null>
      label="Language"
      value={languageValue()}
      notFoundLabel="Unknown"
      options={languages()}
      onSelect={onSelect}
      class={props.class}
    />
  );
};

interface ThemeDropdownProps {
  handle: CodeBlockPublicHandle;
  $handle: ReactiveCodeBlockHandle;
  options: CodeBlockUIOptions;
  theme: "light" | "dark";
  class?: JSX.ClassValue;
}

const ThemeDropdown = (props: ThemeDropdownProps) => {
  const themes = createMemo(() => props.options.themes ?? []);

  const themeValue = createMemo(() => props.$handle.theme()?.[props.theme] ?? null);

  const label = { light: "☀ Light", dark: "☾ Dark" }[props.theme];

  const onSelect = (selected: string | null) => {
    if (selected === null) {
      props.handle.changeTheme(null);
      return;
    }

    const currentTheme = props.$handle.theme();
    const currentLight = currentTheme?.light ?? selected;
    const currentDark = currentTheme?.dark ?? selected;

    const light = props.theme === "light" ? selected : currentLight;
    const dark = props.theme === "dark" ? selected : currentDark;

    props.handle.changeTheme({ light, dark });
  };

  return (
    <OptionDropdown<string | null>
      label={label}
      value={themeValue()}
      notFoundLabel="Unknown"
      options={themes()}
      onSelect={onSelect}
      class={props.class}
    />
  );
};

export interface CodeBlockHighlightProps {
  handle: CodeBlockPublicHandle;
  $handle: ReactiveCodeBlockHandle;
  readOnly: ReactiveReadOnlyPort | undefined;
  options: CodeBlockUIOptions;
}

export const CodeBlockHighlight = (props: CodeBlockHighlightProps) => {
  const optionsPopoverId = createUniqueId();

  const hasLanguages = createMemo(() => (props.options.languages ?? []).length > 0);
  const hasThemes = createMemo(() => (props.options.themes ?? []).length > 0);
  const hasOptions = createMemo(() => hasLanguages() || hasThemes());

  let optionsPopover: HTMLDivElement | undefined;

  const closeNestedPopovers = () => {
    if (!optionsPopover) {
      throw new Error("OptionsPopover shouldn't be undefined.");
    }

    hidePopoverIfOpen(optionsPopover, { instant: true });
  };

  const unsubscribeIsOpen = props.handle.onIsQuickActionsOpenUpdate((isQuickActionsOpen) => {
    if (!isQuickActionsOpen) {
      closeNestedPopovers();
    }
  });

  onCleanup(() => {
    unsubscribeIsOpen();
  });

  return (
    <span class={[{ hidden: !hasOptions() }]}>
      <button
        type="button"
        commandfor={optionsPopoverId}
        command="toggle-popover"
        class="btn-menu-trigger flex items-center justify-center rounded p-1"
        aria-label="Code block options"
        disabled={props.readOnly?.isEnabled()}
      >
        <Icon name="DotsThreeHorizontal" class="size-4" />
      </button>

      <div
        ref={(el) => {
          optionsPopover = el;
        }}
        id={optionsPopoverId}
        popover="auto"
        class="w-32 space-y-2 rounded-lg border border-neutral-200 bg-white p-2 shadow-sm [position-area:center_bottom] dark:border-neutral-700 dark:bg-neutral-900"
      >
        <LanguageDropdown
          handle={props.handle}
          $handle={props.$handle}
          options={props.options}
          class={[{ hidden: !hasLanguages() }]}
        />
        <ThemeDropdown
          handle={props.handle}
          $handle={props.$handle}
          options={props.options}
          theme="light"
          class={[{ hidden: !hasThemes() }]}
        />
        <ThemeDropdown
          handle={props.handle}
          $handle={props.$handle}
          options={props.options}
          theme="dark"
          class={[{ hidden: !hasThemes() }]}
        />
      </div>
    </span>
  );
};
