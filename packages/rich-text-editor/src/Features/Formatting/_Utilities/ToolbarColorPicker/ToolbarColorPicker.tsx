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
import { getClickPointerType } from "#utilities";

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

  const onDialogToggle = (event: ToggleEvent) => {
    const { newState } = event;

    setChecked(newState === "open");
  };

  const defaultLightHsl = untrack(() =>
    ColorFormat.fromColor({ color: props.defaultColors.light }).hslFormat(),
  );
  const defaultDarkHsl = untrack(() =>
    ColorFormat.fromColor({ color: props.defaultColors.dark }).hslFormat(),
  );

  const initialHslColors = untrack(() => getHslThemeColors({ colors: props.values }));
  const initialColorMode = getColorMode(initialHslColors);

  const [lightHsl, setLightHsl] = createSignal<HslFormat>(
    initialHslColors.lightColors.at(0) ?? defaultLightHsl,
  );
  const [darkHsl, setDarkHsl] = createSignal<HslFormat>(
    initialHslColors.darkColors.at(0) ?? defaultDarkHsl,
  );
  const [spectrumHsl, setSpectrumHsl] = createSignal<HslFormat>(untrack(() => lightHsl()));
  const [colorMode, setColorMode] = createSignal<ColorMode>(initialColorMode);
  const initialActiveColors = getDeduplicatedColors([
    ...initialHslColors.lightColors,
    ...initialHslColors.darkColors,
  ]);
  const [activeColors, setActiveColors] = createSignal(initialActiveColors);

  createEffect(
    () => props.values,
    (values) => {
      const hslColors = getHslThemeColors({ colors: values });
      const colorMode = getColorMode(hslColors);

      setColorMode(colorMode);
      setLightHsl(hslColors.lightColors.at(0) ?? defaultLightHsl);
      setDarkHsl(hslColors.darkColors.at(0) ?? defaultDarkHsl);
      setSpectrumHsl(hslColors.lightColors.at(0) ?? defaultLightHsl);

      const activeColors = getDeduplicatedColors([
        ...hslColors.lightColors,
        ...hslColors.darkColors,
      ]);

      setActiveColors(activeColors);
    },
  );

  const onAction: OnActionFn = ({ type }) => {
    closeDialog();

    if (type === "cancel") {
      return;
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
        checked={checked()}
        disabled={props.disabled}
        hasChevron={true}
        commandfor={dialogId}
        aria-expanded={`${checked()}`}
        onClick={onToolbarButtonClick}
      >
        <Icon name={props.iconName} title={props.label} class="size-4" />
      </ToolbarButton>
      <ColorDialog
        ref={dialog}
        id={dialogId}
        label={props.label}
        isModal={isModal()}
        onToggle={onDialogToggle}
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
