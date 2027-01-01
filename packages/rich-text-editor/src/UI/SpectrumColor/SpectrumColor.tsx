import { createMemo, createSignal, untrack } from "solid-js";

import { getClickPointerType } from "#utilities";

import { ColorFormat, type HslFormat } from "../../Color";
import { TransparentBackground } from "../ComplexSVGs";
import { Slider } from "../Slider";
import type {
  GetHorizontalThumbPositionProps,
  GetPositionFromSaturationLightnessProps,
  GetPositionFromSaturationLightnessReturn,
  GetSaturationLightnessFromPositionProps,
  GetSaturationLightnessFromPositionReturn,
  GetThumbPositionInPercentageProps,
  GetThumbPositionInPercentageReturn,
  GetVerticalThumbPositionProps,
  ManageColorUpdateProps,
  ManageThumbUpdateProps,
  SpectrumColorProps,
  ThumbPosition,
} from "./SpectrumColor-types";

const getPositionFromSaturationLightness = ({
  saturation,
  lightness,
}: GetPositionFromSaturationLightnessProps): GetPositionFromSaturationLightnessReturn => {
  const s = saturation / 100;
  const l = lightness / 100;

  const lightFactor = s * (l < 0.5 ? l : 1 - l);

  const xPosition = (lightFactor === 0 ? 0 : (2 * lightFactor) / (l + lightFactor)) * 100;

  const yPosition = (l + lightFactor) * 100;

  return { xPosition, yPosition };
};

const isSameHsl = (a: HslFormat, b: HslFormat) =>
  a.h === b.h && a.s === b.s && a.l === b.l && a.a === b.a;

const getHorizontalThumbPosition = ({
  clientX,
  panelLeft,
  panelRight,
  panelWidth,
}: GetHorizontalThumbPositionProps) => {
  if (clientX <= panelLeft) {
    return 0;
  }

  if (clientX >= panelRight) {
    return 100;
  }

  const thumbPosition = clientX - panelLeft;

  const positionInPercentage = (thumbPosition / panelWidth) * 100;

  return positionInPercentage;
};

const getVerticalThumbPosition = ({
  clientY,
  panelTop,
  panelBottom,
  panelHeight,
}: GetVerticalThumbPositionProps) => {
  if (clientY <= panelTop) {
    return 100;
  }

  if (clientY >= panelBottom) {
    return 0;
  }

  const thumbPosition = panelBottom - clientY;

  const positionInPercentage = (thumbPosition / panelHeight) * 100;

  return positionInPercentage;
};

/**
 * Gets the position in percentage for the css anchor() function.
 *
 * It calculates the position based on the {@link sliderTrack}'s bounds and the client(X|Y).
 */
const getThumbPositionInPercentage = ({
  panel,
  clientX,
  clientY,
}: GetThumbPositionInPercentageProps): GetThumbPositionInPercentageReturn => {
  const { bottom, height, left, right, top, width } = panel.getBoundingClientRect();

  const xPosition = getHorizontalThumbPosition({
    clientX,
    panelLeft: left,
    panelRight: right,
    panelWidth: width,
  });

  const yPosition = getVerticalThumbPosition({
    clientY,
    panelTop: top,
    panelBottom: bottom,
    panelHeight: height,
  });

  return { xPosition, yPosition };
};

const getSaturationLightnessFromPosition = ({
  xPosition,
  yPosition,
}: GetSaturationLightnessFromPositionProps): GetSaturationLightnessFromPositionReturn => {
  const xPercentage = xPosition / 100;
  const yPercentage = yPosition / 100;

  const lightnessScale = (2 - xPercentage) * yPercentage;

  const lightness = (lightnessScale / 2) * 100;

  if (xPercentage === 0 || yPercentage === 0) {
    return { saturation: 0, lightness };
  }

  const saturation =
    ((xPercentage * yPercentage) / (lightnessScale < 1 ? lightnessScale : 2 - lightnessScale)) *
    100;

  return { saturation, lightness };
};

const panelAnchor = "--panel-anchor";

const thumbSize = 18;

// In percentage of the panel's size
const thumbKeySteps: Record<string, ThumbPosition> = {
  ArrowUp: { xPosition: 0, yPosition: 2 },
  ArrowDown: { xPosition: 0, yPosition: -2 },
  ArrowLeft: { xPosition: -2, yPosition: 0 },
  ArrowRight: { xPosition: 2, yPosition: 0 },
};

const transparentBgAnchor = "--transparent-bg-anchor";

const checkerboard = "repeating-conic-gradient(#ffffff 0 25%, #dcdcdc 0 50%) 0 0 / 12px 12px";

export const SpectrumColor = (props: SpectrumColorProps) => {
  // The last HSL this component emitted or received from outside; a plain guard, not reactive.
  let scopedHsl = untrack(() => props.hsl);

  /**
   * Calculating the thumb positions from HSL gets slightly different results,
   * therefore the thumbs only follow the HSL when it is updated from outside of
   * the component. An echo of our own update keeps the previous value, so
   * nothing downstream re-runs.
   */
  const externalHsl = createMemo<HslFormat>((prev) => {
    const hsl = props.hsl;

    if (prev && isSameHsl(hsl, scopedHsl)) {
      return prev;
    }

    scopedHsl = hsl;

    return hsl;
  });

  // Writable derived: recomputed when the HSL changes from outside, set directly while dragging.
  const [spectrumThumbPosition, setSpectrumThumbPosition] = createSignal<ThumbPosition>(() =>
    getPositionFromSaturationLightness({
      saturation: externalHsl().s,
      lightness: externalHsl().l,
    }),
  );

  const [isThumbEnlarged, setIsThumbEnlarged] = createSignal(false);

  let panel: HTMLDivElement | undefined;

  // The distance between the pointer and the thumb's center
  let grabOffset = { x: 0, y: 0 };
  let hasThumbMoved = false;

  const hslColor = createMemo(() => ColorFormat.hsl(props.hsl).color());

  const filledHslColor = createMemo(() => ColorFormat.hsl({ ...props.hsl, a: 1 }).color());

  const hueColor = createMemo(() =>
    ColorFormat.hsl({ h: props.hsl.h, s: 100, l: 50, a: 1 }).color(),
  );

  const hueSliderTrackColor = createMemo(() =>
    Array.from({ length: 12 }, (_, i) =>
      ColorFormat.hsl({ h: i * 30, s: 100, l: 50, a: 1 }).color(),
    ).join(", "),
  );

  const alphaSliderTrackColor = createMemo(() => ColorFormat.hsl({ ...props.hsl, a: 0.7 }).color());

  const manageColorUpdate = ({ hsl }: ManageColorUpdateProps) => {
    scopedHsl = hsl;
    props.onColorChange({ hsl });
  };

  const moveThumb = ({ xPosition, yPosition }: ThumbPosition) => {
    setSpectrumThumbPosition({ xPosition, yPosition });

    const { saturation, lightness } = getSaturationLightnessFromPosition({
      xPosition,
      yPosition,
    });

    const roundedS = Math.max(0, Math.min(100, saturation));
    const roundedL = Math.max(0, Math.min(100, lightness));

    manageColorUpdate({ hsl: { ...props.hsl, s: roundedS, l: roundedL } });
  };

  const manageThumbUpdate = ({ clientX, clientY, panel }: ManageThumbUpdateProps) => {
    const thumbPosition = getThumbPositionInPercentage({ clientX, clientY, panel });

    moveThumb(thumbPosition);
  };

  const onThumbKeyDown = (event: KeyboardEvent) => {
    const step = thumbKeySteps[event.key];

    if (!step) {
      return;
    }

    event.preventDefault();

    const { xPosition, yPosition } = spectrumThumbPosition();

    moveThumb({
      xPosition: Math.max(0, Math.min(100, xPosition + step.xPosition)),
      yPosition: Math.max(0, Math.min(100, yPosition + step.yPosition)),
    });
  };

  const thumbValueText = createMemo(() => {
    const { xPosition, yPosition } = spectrumThumbPosition();

    return `Saturation ${Math.round(xPosition)}%, brightness ${Math.round(yPosition)}%`;
  });

  // Touch and pen can only drag the thumb, so the rest of the panel stays scrollable
  const onPointerDown = (pointerEvent: PointerEvent) => {
    const { pointerId, pointerType, clientX, clientY } = pointerEvent;

    hasThumbMoved = false;

    if (pointerType !== "mouse") {
      return;
    }

    pointerEvent.preventDefault();

    if (!panel) {
      throw new Error("Panel can't be null.");
    }

    panel.setPointerCapture(pointerId);

    panel.style.cursor = "move";

    manageThumbUpdate({ clientX, clientY, panel });
  };

  const onThumbPointerDown = (pointerEvent: PointerEvent) => {
    const { pointerId, pointerType, currentTarget, clientX, clientY } = pointerEvent;

    if (pointerType === "mouse") {
      return;
    }

    if (!panel) {
      throw new Error("Panel can't be null.");
    }

    if (!(currentTarget instanceof HTMLElement)) {
      throw new Error("CurrentTarget's type is invalid.");
    }

    const { left, top, width, height } = currentTarget.getBoundingClientRect();

    grabOffset = { x: clientX - (left + width / 2), y: clientY - (top + height / 2) };

    panel.setPointerCapture(pointerId);

    setIsThumbEnlarged(true);
  };

  const onPointerMove = (pointerEvent: PointerEvent) => {
    const { pointerId, clientX, clientY } = pointerEvent;

    if (!panel) {
      throw new Error("Panel can't be null.");
    }

    if (!panel.hasPointerCapture(pointerId)) {
      return;
    }

    hasThumbMoved = true;

    manageThumbUpdate({ clientX: clientX - grabOffset.x, clientY: clientY - grabOffset.y, panel });
  };

  // Moves the thumb to a tap. A short drag ends with a click too, which is ignored.
  const onClick = (event: MouseEvent) => {
    const { clientX, clientY } = event;
    const pointerType = getClickPointerType(event);

    if (pointerType === "mouse" || hasThumbMoved) {
      return;
    }

    if (!panel) {
      throw new Error("Panel can't be null.");
    }

    manageThumbUpdate({ clientX, clientY, panel });
  };

  const onLostPointerCapture = () => {
    if (!panel) {
      throw new Error("Panel can't be null.");
    }

    panel.style.removeProperty("cursor");

    grabOffset = { x: 0, y: 0 };

    setIsThumbEnlarged(false);
  };

  const onHueChange = (hue: number) => {
    manageColorUpdate({ hsl: { ...props.hsl, h: hue } });
  };

  const onAlphaChange = (alpha: number) => {
    manageColorUpdate({ hsl: { ...props.hsl, a: alpha } });
  };

  return (
    <div class={["inline-block", props.class]} style={props.style}>
      <div
        ref={panel}
        role="presentation"
        class="cursor-crosshair touch-manipulation"
        style={{
          "anchor-scope": panelAnchor,
          "anchor-name": panelAnchor,
          width: `${props.spectrumWidth}px`,
          height: `${props.spectrumHeight}px`,
          "background-color": hueColor(),
        }}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onLostPointerCapture={onLostPointerCapture}
        onClick={onClick}
      >
        <div
          class="absolute"
          style={{
            "position-anchor": panelAnchor,
            top: "anchor(top)",
            left: "anchor(left)",
            right: "anchor(right)",
            bottom: "anchor(bottom)",
            "background-image": `linear-gradient(to top, black, #fff0),
							linear-gradient(to right, white, #0000)`,
          }}
        />
        <span
          role="slider"
          tabindex={0}
          aria-label="Saturation and brightness"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(spectrumThumbPosition().xPosition)}
          aria-valuetext={thumbValueText()}
          class={[
            "absolute touch-none rounded-full border-2 border-white shadow-[0px_0px_4px_1px_#888] focus-ring transition-[scale] any-pointer-coarse:before:absolute any-pointer-coarse:before:-inset-3.75 any-pointer-coarse:before:rounded-full",
            { "scale-150": isThumbEnlarged() },
          ]}
          style={{
            "position-anchor": panelAnchor,
            top: `calc(anchor(${100 - spectrumThumbPosition().yPosition}%) - ${thumbSize / 2}px)`,
            left: `calc(anchor(${spectrumThumbPosition().xPosition}%) - ${thumbSize / 2}px)`,
            width: `${thumbSize}px`,
            height: `${thumbSize}px`,
            "background-color": filledHslColor(),
          }}
          onPointerDown={onThumbPointerDown}
          onKeyDown={onThumbKeyDown}
        />
      </div>
      <div class="px-2 py-4">
        <div class="flex gap-6">
          <span style={{ "anchor-scope": transparentBgAnchor }}>
            <TransparentBackground
              width="100%"
              height="100%"
              squareSize={10}
              class="size-12 rounded-full"
              style={{ "anchor-name": transparentBgAnchor }}
            />
            <span
              // Setting it size-12 causes "px bug" due to rounded-full (visible in dark-mode)
              class="absolute size-12.5 rounded-full"
              style={{
                "position-anchor": transparentBgAnchor,
                "position-area": "center",
                "background-color": hslColor(),
              }}
            />
          </span>
          <div class="flex grow flex-col justify-between">
            <Slider
              label="Hue"
              min={0}
              max={359}
              step={2}
              value={props.hsl.h}
              trackColor={`linear-gradient(to right, ${hueSliderTrackColor()})`}
              thumbColor={hueColor()}
              class="cursor-crosshair"
              onChange={onHueChange}
            />
            <Slider
              label="Opacity"
              min={0}
              max={1}
              step={0.01}
              value={props.hsl.a}
              trackColor={`linear-gradient(to left, ${alphaSliderTrackColor()}, #fff0), ${checkerboard}`}
              thumbColor="#b3b3b3"
              class="cursor-crosshair"
              onChange={onAlphaChange}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
