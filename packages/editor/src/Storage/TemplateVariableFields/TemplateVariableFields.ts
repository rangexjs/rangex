export const maxTemplateVariableFieldCount = 200;

export const maxTemplateVariableFieldNameLength = 256;

export const maxTemplateVariableFieldValueLength = 1000;

/*
 * A field name is valid if it isn't empty and it's at most maxTemplateVariableFieldNameLength characters long.
 */
export const isTemplateVariableFieldName = (value: unknown) => {
  return (
    typeof value === "string" && value !== "" && value.length <= maxTemplateVariableFieldNameLength
  );
};

/*
 * A stored field value is valid if it's at most maxTemplateVariableFieldValueLength characters long.
 */
export const isTemplateVariableFieldValue = (value: unknown) => {
  return typeof value === "string" && value.length <= maxTemplateVariableFieldValueLength;
};
