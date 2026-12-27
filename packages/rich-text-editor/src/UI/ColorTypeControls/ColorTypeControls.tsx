import { createEffect, createSignal, createUniqueId, For, untrack } from "solid-js";

import { ColorFormat, type HslFormat } from "#color";

import { Icon } from "../Icon";
import { createTextFieldController, InputTextField } from "../InputFields";
import type {
  ColorFormatButtonProps,
  ColorType,
  ColorTypeControlsParams,
} from "./ColorTypeControls-type";

const getHexValue = (hsl: HslFormat) => {
  return ColorFormat.hsl(hsl).hex().hex.slice(1, 7);
};

const getRgbValue = (hsl: HslFormat) => {
  const { r, g, b } = ColorFormat.hsl(hsl).rgb({ round: true });

  return { r: `${r}`, g: `${g}`, b: `${b}` };
};

const getHslValue = (hsl: HslFormat) => {
  const { h, s, l } = ColorFormat.roundHsl(hsl);

  return { h: `${h}`, s: `${s}`, l: `${l}` };
};

const getAlphaInPercentage = (alpha: number) => {
  return `${Math.floor(alpha * 100)}`;
};

const ColorFormatButton = (props: ColorFormatButtonProps) => {
  const popoverId = createUniqueId();

  const colorFormats: ColorType[] = ["Hex", "RGB", "HSL"];

  return (
    <div class={[props.class]}>
      <button
        type="button"
        commandfor={popoverId}
        command="toggle-popover"
        class="btn-neutral-solid flex w-16 items-center justify-between rounded-sm px-2 py-1 text-sm font-semibold"
      >
        <span>{props.colorFormat()}</span>
        <Icon name="CaretDown" class="size-2" />
      </button>
      <div
        id={popoverId}
        popover="auto"
        class="mt-1 w-[anchor-size(width)] rounded-md border border-neutral-200 bg-white p-1 shadow-md [position-area:span-right_bottom] dark:border-neutral-700 dark:bg-neutral-900"
      >
        <ul class="space-y-0.5">
          <For each={colorFormats}>
            {(item) => (
              <li>
                <button
                  type="button"
                  commandfor={popoverId}
                  command="hide-popover"
                  class={[
                    "w-full cursor-pointer rounded-xs border border-transparent px-2 py-1 text-start text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-100 hover:text-neutral-900 active:border-neutral-200 active:bg-neutral-100 dark:text-neutral-200 dark:hover:bg-neutral-800 dark:hover:text-neutral-100 dark:active:border-neutral-600 dark:active:bg-neutral-800",
                    { hidden: item === props.colorFormat() },
                  ]}
                  onClick={() => props.setColorFormat(item)}
                >
                  {item}
                </button>
              </li>
            )}
          </For>
        </ul>
      </div>
    </div>
  );
};

export const ColorTypeControls = (props: ColorTypeControlsParams) => {
  const [colorType, setColorType] = createSignal<ColorType>("Hex");

  const initialHsl = untrack(() => props.hsl);

  const [hexHandle, hexControls] = createTextFieldController<HTMLInputElement>({
    defaultValue: getHexValue(initialHsl),
  });

  const [rgbRedHandle, rgbRedControls] = createTextFieldController<HTMLInputElement>({
    defaultValue: getRgbValue(initialHsl).r,
  });

  const [rgbGreenHandle, rgbGreenControls] = createTextFieldController<HTMLInputElement>({
    defaultValue: getRgbValue(initialHsl).g,
  });

  const [rgbBlueHandle, rgbBlueControls] = createTextFieldController<HTMLInputElement>({
    defaultValue: getRgbValue(initialHsl).b,
  });

  const [hslHueHandle, hslHueControls] = createTextFieldController<HTMLInputElement>({
    defaultValue: getHslValue(initialHsl).h,
  });

  const [hslSatHandle, hslSatControls] = createTextFieldController<HTMLInputElement>({
    defaultValue: getHslValue(initialHsl).s,
  });

  const [hslLightHandle, hslLightControls] = createTextFieldController<HTMLInputElement>({
    defaultValue: getHslValue(initialHsl).l,
  });

  const [alphaHandle, alphaControls] = createTextFieldController<HTMLInputElement>({
    defaultValue: getAlphaInPercentage(initialHsl.a),
  });

  const updateHexValue = () => {
    const value = hexHandle.value();

    if (!ColorFormat.hex({ hex: value }).isValid()) {
      hexHandle.setValue(getHexValue(props.hsl));
      return;
    }

    const hsl = ColorFormat.hex({ hex: value }).hsl({});
    props.onColorChange({ hsl: { ...hsl, a: props.hsl.a } });
  };

  const handleHexKeydown = (event: KeyboardEvent) => {
    if (event.code === "Enter") {
      updateHexValue();
    }
  };

  const handleHexBlur = () => {
    updateHexValue();
  };

  const handleRgbBeforeInput = (event: InputEvent) => {
    const { inputType, data } = event;

    if (inputType !== "insertText" && inputType !== "insertFromPaste") {
      return;
    }

    if (!data || /[^\d]/.test(data)) {
      event.preventDefault();
    }
  };

  const updateRgbInputs = (hsl: HslFormat) => {
    const { r, g, b } = getRgbValue(hsl);
    rgbRedHandle.setValue(r);
    rgbGreenHandle.setValue(g);
    rgbBlueHandle.setValue(b);
  };

  const updateRgbValue = () => {
    const red = rgbRedHandle.value();
    const green = rgbGreenHandle.value();
    const blue = rgbBlueHandle.value();

    if (!(red && green && blue)) {
      updateRgbInputs(props.hsl);
      return;
    }

    const rgb = ColorFormat.normalizeRgb({
      r: +red,
      g: +green,
      b: +blue,
      a: props.hsl.a,
    });

    if (!ColorFormat.rgb(rgb).isValid()) {
      updateRgbInputs(props.hsl);
      return;
    }

    const hsl = ColorFormat.rgb(rgb).hsl({});
    props.onColorChange({ hsl });
  };

  const handleRgbKeydown = (event: KeyboardEvent) => {
    if (event.code === "Enter") {
      updateRgbValue();
    }
  };

  const handleRgbBlur = () => {
    updateRgbValue();
  };

  const handleHslBeforeInput = (event: InputEvent) => {
    const { inputType, data } = event;

    if (inputType !== "insertText" && inputType !== "insertFromPaste") {
      return;
    }

    if (!data || /[^\d]/.test(data)) {
      event.preventDefault();
    }
  };

  const updateHslInputs = (hsl: HslFormat) => {
    const { h, s, l } = getHslValue(hsl);

    hslHueHandle.setValue(h);
    hslSatHandle.setValue(s);
    hslLightHandle.setValue(l);
  };

  const updateHslValue = () => {
    const hue = hslHueHandle.value();
    const sat = hslSatHandle.value();
    const light = hslLightHandle.value();

    if (!(hue && sat && light)) {
      updateHslInputs(props.hsl);
      return;
    }

    const hsl = ColorFormat.normalizeHsl({
      h: +hue,
      s: +sat,
      l: +light,
      a: props.hsl.a,
    });

    if (!ColorFormat.hsl(hsl).isValid()) {
      updateHslInputs(props.hsl);
      return;
    }

    props.onColorChange({ hsl });
  };

  const handleHslKeydown = (event: KeyboardEvent) => {
    if (event.code === "Enter") {
      updateHslValue();
    }
  };

  const handleHslBlur = () => {
    updateHslValue();
  };

  const handleAlphaBeforeInput = (event: InputEvent) => {
    const { inputType, data } = event;

    if (inputType !== "insertText" && inputType !== "insertFromPaste") {
      return;
    }

    if (!data || /[^\d]/.test(data)) {
      event.preventDefault();
    }
  };

  const updateAlphaValue = () => {
    const value = alphaHandle.value();

    if (!value) {
      alphaHandle.setValue(`${Math.floor(props.hsl.a * 100)}`);
      return;
    }

    const normalizedValue = Math.max(0, Math.min(100, +value)) / 100;

    props.onColorChange({ hsl: { ...props.hsl, a: normalizedValue } });
  };

  const handleAlphaKeydown = (event: KeyboardEvent) => {
    if (event.code === "Enter") {
      updateAlphaValue();
    }
  };

  const handleAlphaBlur = () => {
    updateAlphaValue();
  };

  createEffect(
    () => props.hsl,
    (hsl) => {
      hexHandle.setValue(getHexValue(hsl));
      updateRgbInputs(hsl);
      updateHslInputs(hsl);
      alphaHandle.setValue(getAlphaInPercentage(hsl.a));
    },
  );

  const copyColorToClipboard = async () => {
    try {
      const text = {
        Hex: () => {
          return ColorFormat.hsl(props.hsl).hex().hex;
        },
        RGB: () => {
          const { r, g, b, a } = ColorFormat.hsl(props.hsl).rgb({
            round: true,
          });

          return `rgba(${r}, ${g}, ${b}, ${a})`;
        },
        HSL: () => {
          const { h, s, l, a } = ColorFormat.roundHsl(props.hsl);

          return `hsla(${h}, ${s}, ${l}, ${a})`;
        },
      }[colorType()]();

      await navigator.clipboard.writeText(text);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div class="flex gap-2">
      <ColorFormatButton
        colorFormat={colorType}
        setColorFormat={setColorType}
        class={props.buttonContainerClass}
      />

      <div
        class={[
          "inline-flex rounded-sm border border-neutral-300 bg-neutral-100 text-sm font-semibold text-neutral-600 dark:border-neutral-600 dark:bg-neutral-800 dark:text-neutral-300",
          props.colorContainerClass,
        ]}
      >
        <div class="w-full">
          <div class={["h-full content-center", { hidden: colorType() !== "Hex" }]}>
            <InputTextField
              type="text"
              class="w-full text-center outline-none"
              onKeyDown={handleHexKeydown}
              onBlur={handleHexBlur}
              aria-label="Hex"
              spellcheck={false}
              {...hexControls}
            />
          </div>

          <div class={["flex h-full", { hidden: colorType() !== "RGB" }]}>
            <div class="content-center border-r border-neutral-300 dark:border-neutral-600">
              <InputTextField
                type="text"
                class="w-full text-center outline-none"
                onBeforeInput={handleRgbBeforeInput}
                onKeyDown={handleRgbKeydown}
                onBlur={handleRgbBlur}
                aria-label="Red"
                spellcheck={false}
                {...rgbRedControls}
              />
            </div>

            <div class="h-full content-center border-r border-neutral-300 dark:border-neutral-600">
              <InputTextField
                type="text"
                class="w-full text-center outline-none"
                onBeforeInput={handleRgbBeforeInput}
                onKeyDown={handleRgbKeydown}
                onBlur={handleRgbBlur}
                aria-label="Green"
                spellcheck={false}
                {...rgbGreenControls}
              />
            </div>

            <div class="h-full content-center">
              <InputTextField
                type="text"
                class="w-full text-center outline-none"
                onBeforeInput={handleRgbBeforeInput}
                onKeyDown={handleRgbKeydown}
                onBlur={handleRgbBlur}
                aria-label="Blue"
                spellcheck={false}
                {...rgbBlueControls}
              />
            </div>
          </div>

          <div class={["flex h-full", { hidden: colorType() !== "HSL" }]}>
            <div class="content-center border-r border-neutral-300 dark:border-neutral-600">
              <InputTextField
                type="text"
                class="w-full text-center outline-none"
                onBeforeInput={handleHslBeforeInput}
                onKeyDown={handleHslKeydown}
                onBlur={handleHslBlur}
                aria-label="Hue"
                spellcheck={false}
                {...hslHueControls}
              />
            </div>

            <div class="h-full content-center border-r border-neutral-300 dark:border-neutral-600">
              <InputTextField
                type="text"
                class="w-full text-center outline-none"
                onBeforeInput={handleHslBeforeInput}
                onKeyDown={handleHslKeydown}
                onBlur={handleHslBlur}
                aria-label="Saturation"
                spellcheck={false}
                {...hslSatControls}
              />
            </div>

            <div class="h-full content-center">
              <InputTextField
                type="text"
                class="w-full text-center outline-none"
                onBeforeInput={handleHslBeforeInput}
                onKeyDown={handleHslKeydown}
                onBlur={handleHslBlur}
                aria-label="Lightness"
                spellcheck={false}
                {...hslLightControls}
              />
            </div>
          </div>
        </div>

        <div class="inline-flex items-center border-l border-neutral-300 px-1 dark:border-neutral-600">
          <InputTextField
            type="text"
            class="w-8 text-center outline-none"
            maxlength="3"
            onBeforeInput={handleAlphaBeforeInput}
            onKeyDown={handleAlphaKeydown}
            onBlur={handleAlphaBlur}
            aria-label="Alpha"
            spellcheck={false}
            {...alphaControls}
          />
          <span>%</span>
        </div>
      </div>

      <button
        type="button"
        class="btn-neutral-solid rounded-sm px-1.5"
        onClick={() => copyColorToClipboard()}
      >
        <Icon name="CopySimple" title="Copy color" class="size-4" />
      </button>
    </div>
  );
};
