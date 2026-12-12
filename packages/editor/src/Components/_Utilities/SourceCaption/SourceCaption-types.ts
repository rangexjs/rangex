import type { HTMLLayout } from "@rangex/core";

export type CaptionPosition = "above" | "below";

export interface CaptionState {
  captionEnabled: boolean;
  captionPosition: CaptionPosition;
}

export interface GetSourceCaptionParams {
  figure: HTMLLayout;
  sourceElement: HTMLLayout;
}

export type GetSourceCaptionResult = CaptionState;

export interface SetSourceCaptionEnabledParams {
  figure: HTMLLayout;
  enabled: boolean;
  position: CaptionPosition;
}

export interface SetSourceCaptionPositionParams {
  figure: HTMLLayout;
  sourceElement: HTMLLayout;
  position: CaptionPosition;
}
