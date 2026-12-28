import { ReadOnly, TemplateVariable } from "@rangex/solid";
import { createMemo, createSignal, createUniqueId, For, Show } from "solid-js";

import { useEditorContext, useUIOptionsContext } from "#context";
import { Icon } from "#ui";
import { navigateOptions, openPopoverOnArrowDown, returnFocusToInvoker } from "#utilities";

import { ToolbarButton } from "../../_Utilities";
import { TemplateVariableModal } from "./TemplateVariableModal";

const optionClass =
  "btn-neutral-ghost flex w-full items-center rounded-xs px-2 py-1 text-xs font-semibold whitespace-nowrap";

export const TemplateVariableToolbarButton = () => {
  const editor = useEditorContext();
  const uiOptions = useUIOptionsContext();
  const { templateVariable, readOnly } = editor;

  if (!templateVariable) {
    throw new Error("TemplateVariable can't be undefined.");
  }

  if (!uiOptions.templateVariable) {
    throw new Error("TemplateVariable UI options can't be undefined.");
  }

  const { dropdown, sections = [] } = uiOptions.templateVariable;

  const $templateVariable = TemplateVariable(templateVariable);
  const $readOnly = ReadOnly(readOnly);

  const [checked, setChecked] = createSignal(false);

  const insertDisabled = createMemo(() => !$templateVariable.canInsert());

  const disabled = createMemo(() => !!$readOnly?.enabled());

  const hasSections = !!sections.length;

  const popoverId = createUniqueId();
  const modalId = createUniqueId();

  let button: HTMLButtonElement | undefined;
  let popover: HTMLDivElement | undefined;

  const onPopoverToggle = ({ newState }: ToggleEvent) => {
    setChecked(newState === "open");
  };

  const onModalClose = () => {
    if (!button) {
      throw new Error("Button can't be undefined.");
    }

    button.focus();
  };

  return (
    <span>
      <ToolbarButton
        ref={(el) => (button = el)}
        checked={checked()}
        disabled={disabled()}
        hasChevron={true}
        commandfor={popoverId}
        command="toggle-popover"
        onKeyDown={(event) => openPopoverOnArrowDown({ event, popover })}
      >
        <Icon name="TemplateVariable" title="Template variable" class="size-4" />
      </ToolbarButton>

      <div
        ref={popover}
        id={popoverId}
        popover="auto"
        class="mt-1 max-h-[min(100%,360px)] scrollbar-thin rounded-md border border-neutral-200 bg-white p-1 shadow-sm [position-area:bottom_center] dark:border-neutral-700 dark:bg-neutral-900"
        onBeforeToggle={(event) => returnFocusToInvoker({ event, invoker: button })}
        onToggle={onPopoverToggle}
      >
        <Show when={hasSections}>
          <button
            type="button"
            autofocus
            class={optionClass}
            commandfor={modalId}
            command="show-modal"
            onKeyDown={(event) => navigateOptions({ event, popover })}
          >
            Edit values…
          </button>
          <hr class="my-1 border-neutral-200 dark:border-neutral-700" />
        </Show>
        <ul class="space-y-0.5">
          <For each={dropdown}>
            {(item, index) => (
              <li>
                <button
                  type="button"
                  autofocus={!hasSections && index() === 0}
                  class={optionClass}
                  disabled={insertDisabled()}
                  commandfor={popoverId}
                  command="hide-popover"
                  onClick={() => templateVariable.insert({ fieldName: item.fieldName })}
                  onKeyDown={(event) => navigateOptions({ event, popover })}
                >
                  {item.label}
                </button>
              </li>
            )}
          </For>
        </ul>
      </div>

      <Show when={hasSections}>
        <TemplateVariableModal
          modalId={modalId}
          templateVariable={templateVariable}
          sections={sections}
          onClose={onModalClose}
        />
      </Show>
    </span>
  );
};
