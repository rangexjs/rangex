import type { JSX } from "@solidjs/web";

export interface SliderProps {
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  trackColor?: string;
  thumbColor?: string;
  class?: JSX.ClassValue;
  autofocus?: boolean;
  onChange: (value: number) => void;
}

export const Slider = (props: SliderProps) => {
  return (
    <input
      type="range"
      class={["slider", props.class]}
      aria-label={props.label}
      autofocus={props.autofocus}
      min={props.min}
      max={props.max}
      step={props.step}
      value={props.value}
      style={{
        "--slider-track-color": props.trackColor,
        "--slider-thumb-color": props.thumbColor,
      }}
      onInput={(event) => props.onChange(event.currentTarget.valueAsNumber)}
    />
  );
};
