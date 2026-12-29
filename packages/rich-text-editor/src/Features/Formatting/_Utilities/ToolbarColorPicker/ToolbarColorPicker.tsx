import type { LightDarkColor } from "@rangex/editor/formatting";
import { createEffect, createSignal, createUniqueId, untrack } from "solid-js";

import { ColorFormat, type HslFormat } from "#color";
import {
  type ColorMode,
  ColorPanel,
  getColorMode,
  getDeduplicatedColors,
  getHslThemeColors,
  Icon,
  type IconName,
  type OnActionFn,
} from "#ui";
import {
  getClickPointerType,
  isKeyboardClick,
  openPopoverOnArrowDown,
  returnFocusToInvoker,
} from "#utilities";

import { ToolbarButton } from "../../../_Utilities";
import { ColorDialog } from "./ColorDialog";

interface ToolbarColorPickerProps {
  label: string;
  iconName: IconName;
  values: Set<LightDarkColor>;
  disabled: boolean;
  defaultColors: { light: string; dark: string };
  applyColor: (color: LightDarkColor | null) => void;
}

/*
 * A toolbar button with a color panel, which opens as a popover, or as a modal on touch.
 */
export const ToolbarColorPicker = (props: ToolbarColorPickerProps) => {
  const [checked, setChecked] = createSignal(false);
  const [isModal, setIsModal] = createSignal(false);

  const dialogId = createUniqueId();
  let button: HTMLButtonElement | undefined;
  let dialog: HTMLDialogElement | undefined;

  const closeDialog = () => {
    if (!dialog) {
      throw new Error("Dialog can't be undefined.");
    }

    if (isModal()) {
      dialog.close();
    } else {
      dialog.hidePopover();
    }
  };

  const onToolbarButtonClick = (event: MouseEvent) => {
    const { currentTarget } = event;

    if (!(currentTarget instanceof HTMLElement)) {
      throw new Error("CurrentTarget's type is invalid.");
    }

    if (!dialog) {
      throw new Error("Dialog can't be undefined.");
    }

    if (dialog.matches(":popover-open")) {
      closeDialog();
      return;
    }

    const pointerType = getClickPointerType(event);
    const shouldOpenModal = pointerType === "touch" || pointerType === "pen";

    setIsModal(shouldOpenModal);

    if (shouldOpenModal) {
      dialog.showModal();
    } else {
      dialog.showPopover({ source: currentTarget });
    }
  };

  const onToolbarButtonKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "ArrowDown") {
      return;
    }

    setIsModal(false);
    openPopoverOnArrowDown({ event, popover: dialog });
  };

  const focusButton = () => {
    if (!button) {
      throw new Error("Button can't be undefined.");
    }

    button.focus();
  };

  // A popover returns the focus by itself
  const closeModalOnEscape = (event: KeyboardEvent) => {
    if (event.key !== "Escape" || !isModal()) {
      return;
    }

    if (!dialog) {
      throw new Error("Dialog can't be undefined.");
    }

    const isListOpen = !!dialog.querySelector(":popover-open");

    if (isListOpen) {
      return;
    }

    event.preventDefault();
    // The focus is back in the toolbar already, which would handle this press too
    event.stopPropagation();

    closeDialog();
    focusButton();
  };

  // Keeps Tab in the panel until it's closed
  const keepTabInDialog = (event: KeyboardEvent) => {
    const { key, shiftKey, target, defaultPrevented } = event;

    if (key !== "Tab" || defaultPrevented) {
      return;
    }

    if (!dialog) {
      throw new Error("Dialog can't be undefined.");
    }

    event.preventDefault();

    const enabledControls = [
      ...dialog.querySelectorAll<HTMLElement>("button:enabled, input:enabled, [role='slider']"),
    ];
    const tabStops = enabledControls.filter(
      (control) => control.tabIndex === 0 && control.checkVisibility(),
    );

    const focusedIndex = tabStops.findIndex((control) => control === target);
    const previousControl = tabStops.slice(0, focusedIndex).at(-1) ?? tabStops.at(-1);
    const nextControl = tabStops.at(focusedIndex + 1) ?? tabStops.at(0);

    const control = shiftKey ? previousControl : nextControl;

    control?.focus({ focusVisible: true });

    if (control instanceof HTMLInputElement) {
      control.select();
    }
  };

  const onDialogKeyDown = (event: KeyboardEvent) => {
    closeModalOnEscape(event);
    keepTabInDialog(event);
  };

  const onDialogToggle = (event: ToggleEvent) => {
    const { newState } = event;

    setChecked(newState === "open");
  };

  const getDefaultHsl = (theme: "light" | "dark") => {
    const color = props.defaultColors[theme];
    const hsl = ColorFormat.fromColor({ color }).hslFormat();

    return hsl;
  };

  const initialHslColors = untrack(() => getHslThemeColors({ colors: props.values }));
  const initialColorMode = getColorMode(initialHslColors);

  const [lightHsl, setLightHsl] = createSignal<HslFormat>(
    initialHslColors.lightColors.at(0) ?? untrack(() => getDefaultHsl("light")),
  );
  const [darkHsl, setDarkHsl] = createSignal<HslFormat>(
    initialHslColors.darkColors.at(0) ?? untrack(() => getDefaultHsl("dark")),
  );
  const [spectrumHsl, setSpectrumHsl] = createSignal<HslFormat>(untrack(() => lightHsl()));
  const [colorMode, setColorMode] = createSignal<ColorMode>(initialColorMode);
  const initialActiveColors = getDeduplicatedColors([
    ...initialHslColors.lightColors,
    ...initialHslColors.darkColors,
  ]);
  const [activeColors, setActiveColors] = createSignal(initialActiveColors);

  const resetColors = (values: Set<LightDarkColor>) => {
    const hslColors = getHslThemeColors({ colors: values });
    const colorMode = getColorMode(hslColors);

    setColorMode(colorMode);
    setLightHsl(hslColors.lightColors.at(0) ?? getDefaultHsl("light"));
    setDarkHsl(hslColors.darkColors.at(0) ?? getDefaultHsl("dark"));
    setSpectrumHsl(hslColors.lightColors.at(0) ?? getDefaultHsl("light"));

    const activeColors = getDeduplicatedColors([...hslColors.lightColors, ...hslColors.darkColors]);

    setActiveColors(activeColors);
  };

  createEffect(
    () => props.values,
    (values) => {
      resetColors(values);
    },
  );

  const onDialogBeforeToggle = (event: ToggleEvent) => {
    if (event.newState === "open") {
      resetColors(props.values);
    }

    returnFocusToInvoker({ event, invoker: button });
  };

  const onAction: OnActionFn = ({ type, event }) => {
    closeDialog();

    if (type === "cancel" && isKeyboardClick(event)) {
      focusButton();
    }

    if (type === "remove") {
      props.applyColor(null);
    }

    if (type === "apply") {
      props.applyColor({
        light: {
          type: "solid",
          value: ColorFormat.hsl(lightHsl()).hex().hex,
        },
        dark: { type: "solid", value: ColorFormat.hsl(darkHsl()).hex().hex },
      });
    }
  };

  return (
    <span>
      <ToolbarButton
        ref={(el) => (button = el)}
        checked={checked()}
        disabled={props.disabled}
        hasChevron={true}
        commandfor={dialogId}
        aria-expanded={`${checked()}`}
        onClick={onToolbarButtonClick}
        onKeyDown={onToolbarButtonKeyDown}
      >
        <Icon name={props.iconName} title={props.label} class="size-4" />
      </ToolbarButton>
      <ColorDialog
        ref={dialog}
        id={dialogId}
        label={props.label}
        isModal={isModal()}
        onBeforeToggle={onDialogBeforeToggle}
        onToggle={onDialogToggle}
        onKeyDown={onDialogKeyDown}
      >
        <ColorPanel
          lightHsl={lightHsl}
          setLightHsl={setLightHsl}
          darkHsl={darkHsl}
          setDarkHsl={setDarkHsl}
          spectrumHsl={spectrumHsl}
          setSpectrumHsl={setSpectrumHsl}
          colorMode={colorMode}
          setColorMode={setColorMode}
          spectrumWidth={300}
          spectrumHeight={150}
          paletteCols={11}
          activeColors={activeColors()}
          onAction={onAction}
        />
      </ColorDialog>
    </span>
  );
};
