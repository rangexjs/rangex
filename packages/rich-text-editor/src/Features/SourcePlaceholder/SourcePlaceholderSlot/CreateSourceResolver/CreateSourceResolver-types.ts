import type { MediaType } from "@rangex/editor";
import type {
  SourcePlaceholderPublicHandle,
  SourcePlaceholderPublicPort,
} from "@rangex/editor/source-placeholder";
import type { Accessor } from "solid-js";

import type { SlotStatus, SourcePlaceholderSlotSettings } from "../SourcePlaceholderSlot-types";

export interface CreateSourceResolverParams {
  sourcePlaceholder: SourcePlaceholderPublicPort;
  handle: SourcePlaceholderPublicHandle;
  settings: SourcePlaceholderSlotSettings;
}

export interface CreateSourceResolverResult {
  status: Accessor<SlotStatus>;
  resolveFile(type: MediaType, file: File): Promise<void>;
  resolveUrl(url: string): Promise<void>;
}
