import type { InlineComponent } from "@rangex/core";

import type { LinkConfigPort } from "#adapters/Link";

import type { ConfigureFeatureParams } from "../_Utilities";

export interface ConfigureLinkParams extends ConfigureFeatureParams<LinkConfigPort> {}

export interface ConfigureLinkInternals {
  afterInsertionLink: InlineComponent | null;
}
