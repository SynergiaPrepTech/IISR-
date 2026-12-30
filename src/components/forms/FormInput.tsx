import { FormField, inputStyles, type FieldProps } from "./FormField";
export function FormInput({
  label,
  hint,
  error,
  ...props
}: FieldProps & React.ComponentProps<"input">) {
  return (
    <FormField label={label} hint={hint} error={error}>
      {(field) => <input className={inputStyles} {...field} {...props} />}
    </FormField>
  );
}
