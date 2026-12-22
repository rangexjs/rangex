import type { SourcePlaceholderConfigHandle } from "#adapters/SourcePlaceholder";

export interface HandleFileDropParams {
  configHandle: SourcePlaceholderConfigHandle;
  slottedElement: HTMLDivElement;
}

export type HandleFileDropResult = () => void;

export interface FileDropInternals {
  // How many elements the dragged file is currently inside of: the slotted element and its descendants
  dragDepth: number;
}

export type SetDragDepthFn = (dragDepth: number) => void;

export interface HandleDragEnterParams {
  event: DragEvent;
  internals: FileDropInternals;
  setDragDepth: SetDragDepthFn;
}

export interface HandleDragLeaveParams {
  event: DragEvent;
  internals: FileDropInternals;
  setDragDepth: SetDragDepthFn;
}

export interface HandleDropParams {
  event: DragEvent;
  configHandle: SourcePlaceholderConfigHandle;
  setDragDepth: SetDragDepthFn;
}
