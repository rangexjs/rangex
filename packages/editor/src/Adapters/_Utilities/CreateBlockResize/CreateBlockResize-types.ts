import type { AnchorNames, AnchorPositionStyle } from "#engine-links";
import type { Emitter } from "#utilities";

interface ResizeMove {
  deltaPx: number;
  side: "left" | "right";
}

export interface ResizeMoveParams extends ResizeMove {}

export type ResizeMoveFn = (params: ResizeMoveParams) => void;
export type ResizeEndFn = () => void;

export interface HandleParams {
  side: "left" | "right";
  resizeMoveEmitter: Emitter<ResizeMoveFn>;
  resizeEndEmitter: Emitter<ResizeEndFn>;
}

export type BlockResizePortAnchorStyleFn<AnchorName extends string> = (
  anchorNames: AnchorNames<AnchorName>,
) => Omit<AnchorPositionStyle, "position">;

export interface BlockResizePortOptions<AnchorName extends string> {
  getAnchorStyle?: BlockResizePortAnchorStyleFn<AnchorName>;
  hideDelayMs?: number;
}

export interface BlockResizeConfigPort<AnchorName extends string> {
  readonly element: HTMLDivElement;

  getBlockResizeOptions(): Required<BlockResizePortOptions<AnchorName>>;

  onResizeMove(callback: ResizeMoveFn): () => void;
  onResizeEnd(callback: ResizeEndFn): () => void;
}

export interface BlockResizePublicPort<AnchorName extends string> {
  setOptions(options: BlockResizePortOptions<AnchorName>): void;
}

export interface BlockResizePort<AnchorName extends string> {
  configPort: BlockResizeConfigPort<AnchorName>;
  publicPort: BlockResizePublicPort<AnchorName>;
}

export interface BlockResizePortInternals<AnchorName extends string> {
  options: BlockResizePortOptions<AnchorName> | null;
}

export interface CreateBlockResizeParams<AnchorName extends string> {
  floatingContainer: HTMLDivElement;
  defaultOptions: Required<BlockResizePortOptions<AnchorName>>;
}

export interface CreateBlockResizeResult<
  AnchorName extends string,
> extends BlockResizePort<AnchorName> {}
