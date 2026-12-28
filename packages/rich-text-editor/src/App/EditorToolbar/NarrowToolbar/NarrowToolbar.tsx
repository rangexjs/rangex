import { createSignal, flush, Show } from "solid-js";

import { useEditorContext } from "#context";
import { ToolbarButton } from "#features";
import type { NarrowToolbarRow } from "#toolbar";
import { Icon } from "#ui";
import { isKeyboardClick } from "#utilities";

import type { KeyboardNavigation } from "../../_Utilities";
import type { OpenSubToolbarParams, VisibleSubToolbar } from "../SubToolbarButton";
import { ToolbarGroups } from "../ToolbarGroups";

interface NarrowToolbarProps {
  row: NarrowToolbarRow;
  keyboardNavigation: KeyboardNavigation;
}

interface HideSubToolbarParams {
  focusVisible: boolean;
}

const scrollContainerClass = "toolbar-scroll-shadow flex min-w-0 scrollbar-thin overflow-x-auto";

const rowClass = "flex shrink-0 gap-1.5 p-2";

/*
 * A single row that scrolls sideways. An open sub-toolbar lies over it. The row stays mounted below, so its open popovers
 * and its scroll position are kept. The padding is inside the row, so the buttons scroll up to the toolbar's edges.
 */
export const NarrowToolbar = (props: NarrowToolbarProps) => {
  const editor = useEditorContext();

  const [visibleSubToolbar, setVisibleSubToolbar] = createSignal<VisibleSubToolbar | null>(null);

  let subToolbarRow: HTMLDivElement | undefined;

  const showSubToolbar = ({ subToolbar, button, focusVisible }: OpenSubToolbarParams) => {
    setVisibleSubToolbar({ subToolbar, button });
    flush();

    // Taps leave the focus in the text, so the virtual keyboard stays open
    if (!editor.selection.isFocused) {
      if (!subToolbarRow) {
        throw new Error("SubToolbarRow can't be undefined.");
      }

      const controls = props.keyboardNavigation.getControls({ scope: subToolbarRow });

      controls.at(0)?.focus({ focusVisible });
    }
  };

  const hideSubToolbar = ({ focusVisible }: HideSubToolbarParams) => {
    const button = visibleSubToolbar()?.button;

    setVisibleSubToolbar(null);
    flush();

    if (!editor.selection.isFocused) {
      button?.focus({ focusVisible });
    }
  };

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== "Backspace" || !visibleSubToolbar()) {
      return;
    }

    const controls = props.keyboardNavigation.getNavigationControls();

    // In a text field, Backspace deletes text
    if (!controls || controls.focusedControl instanceof HTMLInputElement) {
      return;
    }

    event.preventDefault();

    hideSubToolbar({ focusVisible: true });
  };

  return (
    <div role="presentation" class="grid *:col-start-1 *:row-start-1" onKeyDown={onKeyDown}>
      <div
        class={[
          scrollContainerClass,
          "duration-150",
          {
            "transition-opacity": visibleSubToolbar() === null,
            "invisible opacity-0 transition-[opacity,visibility]": visibleSubToolbar() !== null,
          },
        ]}
      >
        <div class={rowClass}>
          <ToolbarGroups groups={props.row} onSubToolbarOpen={showSubToolbar} />
        </div>
      </div>
      <Show when={visibleSubToolbar()} keyed>
        {({ subToolbar }) => (
          <div class="flex min-w-0" role="group" aria-label={subToolbar.label}>
            <span
              role="presentation"
              class="shrink-0 border-r border-neutral-200 p-2 dark:border-neutral-700"
              // Leaves the focus in the text, so the virtual keyboard stays open
              onPointerDown={(event) => event.preventDefault()}
            >
              <ToolbarButton
                onClick={(event) => hideSubToolbar({ focusVisible: isKeyboardClick(event) })}
              >
                <Icon name="ArrowLeft" title="Back" class="size-4" />
              </ToolbarButton>
            </span>
            <div class="toolbar-reveal min-w-0 flex-1">
              <div class={scrollContainerClass}>
                <div ref={subToolbarRow} class={rowClass}>
                  <ToolbarGroups groups={subToolbar.groups} />
                </div>
              </div>
            </div>
          </div>
        )}
      </Show>
    </div>
  );
};
