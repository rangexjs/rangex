import { BackgroundColor, ReadOnly } from "@rangex/solid";
import { createEffect, createMemo, createSignal, createUniqueId, untrack } from "solid-js";

import { ColorFormat, type HslFormat } from "#color";
import { useEditorContext } from "#context";
import {
  type ColorMode,
  ColorPanel,
  getColorMode,
  getDeduplicatedColors,
  getHslThemeColors,
  Icon,
  type OnActionFn,
} from "#ui";
import { getClickPointerType } from "#utilities";

import { ToolbarButton } from "../../_Utilities";
import { ColorDialog } from "../_Utilities";

/**
 * Note: Gradient-colors are not supported yet.
 */
export const BackgroundColorToolbarButton = () => {
  const editor = useEditorContext();
  const { formatting, readOnly } = editor;

  if (!formatting) {
    throw new Error("Formatting can't be undefined.");
  }

  const $backgroundColor = BackgroundColor(formatting);
  const $readOnly = ReadOnly(readOnly);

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

  const initialHslColors = untrack(() => getHslThemeColors({ colors: $backgroundColor.values() }));
  const initialColorMode = getColorMode(initialHslColors);

  const [lightHsl, setLightHsl] = createSignal<HslFormat>(
    initialHslColors.lightColors.at(0) ?? ColorFormat.fromColor({ color: "white" }).hslFormat(),
  );
  const [darkHsl, setDarkHsl] = createSignal<HslFormat>(
    initialHslColors.darkColors.at(0) ?? ColorFormat.fromColor({ color: "black" }).hslFormat(),
  );
  const [spectrumHsl, setSpectrumHsl] = createSignal<HslFormat>(untrack(() => lightHsl()));
  const [colorMode, setColorMode] = createSignal<ColorMode>(initialColorMode);
  const initialActiveColors = getDeduplicatedColors([
    ...initialHslColors.lightColors,
    ...initialHslColors.darkColors,
  ]);
  const [activeColors, setActiveColors] = createSignal(initialActiveColors);

  createEffect(
    () => $backgroundColor.values(),
    (values) => {
      const hslColors = getHslThemeColors({ colors: values });
      const colorMode = getColorMode(hslColors);

      setColorMode(colorMode);
      setLightHsl(
        hslColors.lightColors.at(0) ?? ColorFormat.fromColor({ color: "white" }).hslFormat(),
      );
      setDarkHsl(
        hslColors.darkColors.at(0) ?? ColorFormat.fromColor({ color: "black" }).hslFormat(),
      );
      setSpectrumHsl(
        hslColors.lightColors.at(0) ?? ColorFormat.fromColor({ color: "white" }).hslFormat(),
      );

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
      formatting.backgroundColor.set(null);
    }

    if (type === "apply") {
      formatting.backgroundColor.set({
        light: {
          type: "solid",
          value: ColorFormat.hsl(lightHsl()).hex().hex,
        },
        dark: { type: "solid", value: ColorFormat.hsl(darkHsl()).hex().hex },
      });
    }
  };

  const disabled = createMemo(() => $backgroundColor.disabled() || !!$readOnly?.enabled());

  return (
    <span>
      <ToolbarButton
        checked={checked()}
        disabled={disabled()}
        hasChevron={true}
        commandfor={dialogId}
        aria-expanded={`${checked()}`}
        onClick={onToolbarButtonClick}
      >
        <Icon name="PaintBucket" title="Background color" class="size-4" />
      </ToolbarButton>
      <ColorDialog
        ref={dialog}
        id={dialogId}
        label="Background color"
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
