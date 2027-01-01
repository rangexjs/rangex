import type { anchorPositionFields } from "./CreateOverlayController";

export interface HideParams {
  instant?: boolean;
}

export type HideFn = (params: HideParams) => void;

export interface CreateLightDismissParams {
  element: HTMLElement;
  isOpen: () => boolean;
  hide: HideFn;
  signal: AbortSignal;
}

export interface CreateLightDismissResult {
  addExemptNode(node: HTMLElement): void;
  removeExemptNode(node: HTMLElement): void;
}

export type OnEscapeFn = () => void;

export interface CreateCloseWatcherParams {
  hide: HideFn;
  onEscape?: OnEscapeFn;
  signal: AbortSignal;
}

export type AnchorPositionField = (typeof anchorPositionFields)[number];

export type AnchorPositionStyle = Partial<Record<AnchorPositionField, string>>;

export type Anchors<Keys extends string> = Record<Keys, HTMLElement>;

export type AnchorNames<Keys extends string> = Record<Keys, string>;

export type GetAnchorStyleFn<Keys extends string> = (
  anchorNames: AnchorNames<Keys>,
) => AnchorPositionStyle;

export interface ApplyAnchorPositionParams {
  element: HTMLElement;
  style: AnchorPositionStyle;
}

export interface OverlayController<ElementType extends HTMLElement = HTMLElement> {
  readonly element: ElementType;
  readonly isOpen: boolean;
  show<Keys extends string>(anchors: Anchors<Keys>, getStyle: GetAnchorStyleFn<Keys>): void;
  hide: HideFn;
  addExemptNode(node: HTMLElement): void;
  removeExemptNode(node: HTMLElement): void;
  cleanup(): void;
}

export type OnAnchoredOverlayToggleFn = (isOpen: boolean) => void;

export interface AnchoredOverlayControllerOptions {
  lightDismiss: boolean;
  closeOnEscape: boolean;
  onToggle?: OnAnchoredOverlayToggleFn;
  onEscape?: OnEscapeFn;
}

export interface CreateAnchoredOverlayControllerParams<ElementType extends HTMLElement> {
  element: ElementType;
  options: AnchoredOverlayControllerOptions;
}

export interface AnchoredOverlayController<
  ElementType extends HTMLElement = HTMLElement,
> extends OverlayController<ElementType> {}

export type OnPopoverOverlayToggleFn = (isOpen: boolean) => void;

export interface PopoverOverlayControllerOptions {
  lightDismiss: boolean;
  closeOnEscape: boolean;
  onToggle?: OnPopoverOverlayToggleFn;
  onEscape?: OnEscapeFn;
}

export interface CreatePopoverOverlayControllerParams {
  element: HTMLElement;
  options: PopoverOverlayControllerOptions;
}

export interface PopoverOverlayController extends OverlayController {}
