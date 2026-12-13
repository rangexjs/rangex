import type { ComponentName } from "#constants";
import type { ComponentValidator } from "#draft-validation";

/*
 * What a component is in a SnapshotSchema: its name and snapshot validator, extended by each component with the
 * settings it was created with (e.g. its attribute validators).
 */
export interface ComponentSchema<
  Name extends ComponentName = ComponentName,
> extends ComponentValidator {
  name: Name;
}
