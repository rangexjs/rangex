import type {
  TemplateVariableFields,
  TemplateVariablePublicPort,
} from "@rangex/editor/template-variable";
import { createUniqueId } from "solid-js";

import type { TemplateVariableModalInput, TemplateVariableSection } from "#context";
import { createTextFieldController, FormField, Icon, InputTextField, TextFieldWrapper } from "#ui";

import { FixedPosModal } from "../../../_Utilities";

interface TemplateVariableModalProps {
  modalId: string;
  templateVariable: TemplateVariablePublicPort;
  sections: TemplateVariableSection[];
  onClose: () => void;
}

const getSectionValue = (inputValues: string[]) => {
  const sectionValue = inputValues.filter((value) => value).join(" ");

  return sectionValue || "Not set";
};

/*
 * A window with one section per group of fields. Only one section is open at a time.
 */
export const TemplateVariableModal = (props: TemplateVariableModalProps) => {
  const createInput = (input: TemplateVariableModalInput) => {
    const [handle, controls] = createTextFieldController<HTMLInputElement>({
      error: {
        patterns: input.patterns,
        custom: {
          // An empty input is valid: the consumer's onUpdate falls back to the placeholder
          isValid: (value) => {
            if (value === "") {
              return true;
            }

            const mismatch = props.templateVariable.validateFieldValue(value);

            return !mismatch;
          },
          message: "Value is too long.",
        },
      },
    });

    return { input, handle, controls, loadedValue: "" };
  };

  const sections = props.sections.map(({ title, inputs, onUpdate }) => ({
    title,
    inputs: inputs.map((input) => createInput(input)),
    onUpdate,
    details: undefined as HTMLDetailsElement | undefined,
  }));

  // Details with the same name close each other
  const accordionName = createUniqueId();

  const showFirstError = (changedSections: typeof sections) => {
    const invalidSection = changedSections.find(({ inputs }) =>
      inputs.some(({ handle }) => handle.checkValidity().hasError),
    );

    if (!invalidSection?.details) {
      throw new Error("InvalidSection's details can't be undefined.");
    }

    const { details } = invalidSection;

    // The content of a closed section can't be focused until its opening transition has started
    const selector = details.open ? "[data-invalid=true]" : "summary";
    const target = details.querySelector<HTMLElement>(selector);

    details.open = true;

    target?.focus();
  };

  const closeSections = () => {
    for (const { details } of sections) {
      if (details) {
        details.open = false;
      }
    }
  };

  const onToggle = (event: ToggleEvent) => {
    if (event.newState !== "open") {
      closeSections();
      return;
    }

    const { fields: fieldsState, fieldsConfig } = props.templateVariable;

    const fields = fieldsState.get();

    // Declared fields without a stored value (e.g. an empty placeholder) are passed as empty strings
    const completeFields: TemplateVariableFields = { ...fields };

    for (const name of Object.keys(fieldsConfig)) {
      if (Object.hasOwn(completeFields, name)) {
        continue;
      }

      completeFields[name] = "";
    }

    for (const item of sections.flatMap(({ inputs }) => inputs)) {
      const value = item.input.readFields(completeFields, fieldsConfig);

      item.handle.setValue(value);
      item.loadedValue = value;
    }
  };

  const updateTemplateVariable = (event: MouseEvent) => {
    // An unchanged section could overwrite values that were set elsewhere
    const changedSections = sections.filter(({ inputs }) =>
      inputs.some(({ handle, loadedValue }) => handle.value() !== loadedValue),
    );

    if (!changedSections.length) {
      return;
    }

    const validatedStates = changedSections.flatMap(({ inputs }) =>
      inputs.map(({ handle }) => handle.validate()),
    );

    const hasError = validatedStates.some((validatedState) => validatedState.hasError);

    if (hasError) {
      event.preventDefault();

      showFirstError(changedSections);
      return;
    }

    const fields: TemplateVariableFields = {};

    for (const { inputs, onUpdate } of changedSections) {
      const inputValues = inputs.map(({ handle }) => handle.value());

      const updatedFields = onUpdate(inputValues, props.templateVariable.fieldsConfig);

      for (const [name, value] of Object.entries(updatedFields)) {
        if (value === undefined) {
          continue;
        }

        fields[name] = value;
      }
    }

    props.templateVariable.fields.set(fields);
  };

  let updateButtonRef: HTMLButtonElement | undefined;

  const handleKeyDown = (event: KeyboardEvent) => {
    if (!updateButtonRef) {
      throw new Error("UpdateButtonRef can't be undefined.");
    }

    if (event.key !== "Enter") {
      return;
    }

    updateButtonRef.click();
  };

  return (
    <FixedPosModal
      id={props.modalId}
      title="Edit values"
      onToggle={onToggle}
      onClose={props.onClose}
    >
      <div class="mb-3 divide-y divide-neutral-200 dark:divide-neutral-700">
        {sections.map((section, index) => (
          <details ref={(el) => (section.details = el)} name={accordionName} class="group">
            <summary
              autofocus={index === 0}
              class="flex cursor-pointer items-center gap-1.5 rounded-xs px-1 py-2 text-sm font-semibold text-neutral-700 select-none dark:text-neutral-200"
            >
              <Icon
                name="CaretRight"
                class="size-2 shrink-0 transition-transform group-open:rotate-90"
              />
              <span class="shrink-0">{section.title}</span>
              <span class="ml-auto truncate pl-2 text-xs font-normal text-neutral-500 dark:text-neutral-400">
                {getSectionValue(section.inputs.map(({ handle }) => handle.value()))}
              </span>
            </summary>
            <div class="px-1 pt-1 pb-2">
              {section.inputs.map(({ input, handle, controls }) => (
                <FormField class="mb-2" for={handle.id} label={input.label} state={handle.state()}>
                  <TextFieldWrapper appearance="primary-outline" size="medium">
                    <InputTextField
                      type="text"
                      placeholder={input.placeholder}
                      spellcheck={false}
                      {...controls}
                      onKeyDown={handleKeyDown}
                    />
                  </TextFieldWrapper>
                </FormField>
              ))}
            </div>
          </details>
        ))}
      </div>

      <div class="text-right">
        <button
          ref={updateButtonRef}
          type="button"
          commandfor={props.modalId}
          command="close"
          class="btn-primary-solid rounded-sm px-4 py-1 text-sm font-semibold"
          onClick={updateTemplateVariable}
        >
          Update
        </button>
      </div>
    </FixedPosModal>
  );
};
