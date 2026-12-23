import type {
  ValidateSourceResult as SourceMismatches,
  SourcePartialPlacementParams,
  SourcePlacementParams,
} from "#adapters/SourcePlaceholder";
import type { ComponentsStore } from "#components-store";

export interface ValidateSourceParams {
  componentsStore: ComponentsStore;
  sourcePlacementParams: SourcePlacementParams;
}

export type ValidateSourceResult = SourceMismatches;

export interface ValidatePartialSourceParams {
  componentsStore: ComponentsStore;
  sourcePartialPlacementParams: SourcePartialPlacementParams;
}

export type ValidatePartialSourceResult = SourceMismatches;
